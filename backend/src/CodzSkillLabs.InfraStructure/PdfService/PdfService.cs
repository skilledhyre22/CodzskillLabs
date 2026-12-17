
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Interfaces.IPdfService;
using Microsoft.AspNetCore.Hosting;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace CodzSkillLabs.InfraStructure.Services;

public class PdfService(IWebHostEnvironment environment) : IPdfService
{
    public byte[] GenerateCurriculumPdf(
        SyllabusResponse syllabus,
        string courseName,
        string cohortName)
    {
        var webRootPath = environment.WebRootPath
            ?? Path.Combine(environment.ContentRootPath, "wwwroot");

        var logoPath = Path.Combine(
            webRootPath,
            "images",
            "logo.png"
        );

        var logo = File.Exists(logoPath)
            ? File.ReadAllBytes(logoPath)
            : null;

        return Document.Create(document =>
        {
            document.Page(page =>
            {
                page.Size(PageSizes.A4);
                page.MarginHorizontal(50);
                page.MarginTop(25);
                page.MarginBottom(38);

                page.DefaultTextStyle(x => x
                    .FontFamily("Lato")
                    .FontSize(9.5f)
                    .FontColor(Colors.Grey.Darken4)
                    .LineHeight(1.35f));

                // HEADER
                page.Header().Column(header =>
                {
                    // LARGE CENTERED LOGO AT TOP
                    if (logo != null)
                    {
                        header.Item()
                            .Height(105)
                            .Width(180)
                            .AlignCenter()
                            .Image(logo)
                            .FitArea();
                    }

                    // ORGANIZATION NAME
                    header.Item()
                        .PaddingTop(5)
                        .AlignCenter()
                        .Text("CODZSKILL")
                        .FontSize(22)
                        .Bold()
                        .LetterSpacing(1.5f)
                        .FontColor(Colors.Blue.Darken3);

                    // COURSE TITLE
                    header.Item()
                        .PaddingTop(5)
                        .AlignCenter()
                        .Text($"{courseName} — Course Syllabus")
                        .FontSize(13)
                        .Bold()
                        .FontColor(Colors.Grey.Darken4);

                    // SUBTITLE
                    header.Item()
                        .PaddingTop(5)
                        .AlignCenter()
                        .Text("Modern .NET 10 • ASP.NET Core 10 • Web API • EF Core 10 • AI")
                        .FontSize(8)
                        .FontColor(Colors.Grey.Darken1);

                    header.Item()
                        .PaddingTop(12)
                        .LineHorizontal(1)
                        .LineColor(Colors.Grey.Lighten2);
                });

                // CONTENT
                page.Content()
                    .PaddingTop(12)
                    .Column(column =>
                    {
                        column.Spacing(8);

                        // COURSE OVERVIEW
                        AddSectionHeading(column, "Course Overview");
                        AddParagraph(column, syllabus.CourseOverview);

                        // DURATION
                        AddSectionHeading(
                            column,
                            "Recommended Minimum Duration"
                        );

                        AddParagraph(
                            column,
                            $"Recommended duration: {syllabus.DurationWeeks} weeks / {syllabus.LearningHours} guided learning hours, plus project and self-practice."
                        );

                        // TARGET AUDIENCE
                        AddSectionHeading(column, "Target Audience");
                        AddBulletList(column, syllabus.TargetAudience);

                        // PREREQUISITES
                        AddSectionHeading(column, "Prerequisites");
                        AddParagraph(column, syllabus.Prerequisites);

                        // COURSE MODULES
                        AddSectionHeading(
                            column,
                            "Course Modules"
                        );

                        if (syllabus.Modules != null)
                        {
                            foreach (var module in syllabus.Modules)
                            {
                                column.Item()
                                    .PaddingTop(9)
                                    .Text(module.ModuleName)
                                    .FontSize(11)
                                    .Bold()
                                    .FontColor(Colors.Blue.Darken3);

                                if (module.Topics == null)
                                    continue;

                                foreach (var topic in module.Topics)
                                {
                                    column.Item()
                                        .PaddingTop(3)
                                        .PaddingLeft(5)
                                        .Row(row =>
                                        {
                                            row.ConstantItem(12)
                                                .Text("•")
                                                .FontSize(9);

                                            row.RelativeItem()
                                                .Text(topic.Title)
                                                .FontSize(9.5f);
                                        });

                                    if (topic.Subtopics == null)
                                        continue;

                                    foreach (var subtopic in topic.Subtopics)
                                    {
                                        column.Item()
                                            .PaddingLeft(25)
                                            .Row(row =>
                                            {
                                                row.ConstantItem(12)
                                                    .Text("–")
                                                    .FontSize(9);

                                                row.RelativeItem()
                                                    .Text(subtopic)
                                                    .FontSize(9)
                                                    .FontColor(Colors.Grey.Darken2);
                                            });
                                    }
                                }
                            }
                        }

                        // WEEKLY STRUCTURE
                        AddSectionHeading(
                            column,
                            "Suggested Weekly Structure"
                        );

                        AddParagraphList(
                            column,
                            syllabus.WeeklyStructure
                        );

                        // CAPSTONE PROJECTS
                        AddSectionHeading(
                            column,
                            "Capstone Project Options"
                        );

                        AddBulletList(
                            column,
                            syllabus.CapstoneProjects
                        );

                        // CAREER SUPPORT
                        AddSectionHeading(
                            column,
                            "Career Support"
                        );

                        AddParagraph(
                            column,
                            syllabus.CareerSupport
                        );

                        // DELIVERY MODEL
                        AddSectionHeading(
                            column,
                            "Recommended Delivery Model"
                        );

                        AddBulletList(
                            column,
                            syllabus.DeliveryModel
                        );

                        // CONTACT
                        AddSectionHeading(
                            column,
                            "Codzskill Contact"
                        );

                        AddContactTable(
                            column,
                            syllabus.ContactEmail,
                            syllabus.ContactNumber,
                            syllabus.Website
                        );

                        // CLOSING MESSAGE
                        column.Item()
                            .PaddingTop(20)
                            .AlignCenter()
                            .Text($"Upgrade Your .NET Skills with {courseName}!")
                            .FontSize(12)
                            .Bold()
                            .FontColor(Colors.Blue.Darken3);
                    });

                // FOOTER
                page.Footer()
                    .PaddingTop(8)
                    .BorderTop(1)
                    .BorderColor(Colors.Grey.Lighten2)
                    .Row(row =>
                    {
                        row.RelativeItem()
                            .Text("CODZSKILL • INDUSTRY-READY LEARNING")
                            .FontSize(8)
                            .FontColor(Colors.Grey.Darken1);

                        row.ConstantItem(80)
                            .AlignRight()
                            .Text(text =>
                            {
                                text.Span("Page ").FontSize(8);
                                text.CurrentPageNumber().FontSize(8);
                                text.Span(" of ").FontSize(8);
                                text.TotalPages().FontSize(8);
                            });
                    });
            });
        }).GeneratePdf();
    }

    // SECTION HEADING
    private static void AddSectionHeading(
        ColumnDescriptor column,
        string heading)
    {
        column.Item()
            .PaddingTop(12)
            .PaddingBottom(3)
            .Text(heading)
            .FontSize(13)
            .Bold()
            .FontColor(Colors.Blue.Darken3);
    }

    // PARAGRAPH
    private static void AddParagraph(
        ColumnDescriptor column,
        string? content)
    {
        if (string.IsNullOrWhiteSpace(content))
            return;

        column.Item()
            .Text(content.Trim())
            .FontSize(9.5f);
    }

    // BULLET LIST
    private static void AddBulletList(
        ColumnDescriptor column,
        string? content)
    {
        if (string.IsNullOrWhiteSpace(content))
            return;

        var items = content.Split(
            new[] { '\n', '\r' },
            StringSplitOptions.RemoveEmptyEntries
        );

        foreach (var item in items)
        {
            var value = item.Trim()
                .TrimStart('•', '-', '–')
                .Trim();

            if (string.IsNullOrWhiteSpace(value))
                continue;

            column.Item()
                .PaddingLeft(5)
                .Row(row =>
                {
                    row.ConstantItem(14)
                        .Text("•")
                        .FontSize(9.5f);

                    row.RelativeItem()
                        .Text(value)
                        .FontSize(9.5f);
                });
        }
    }

    // PARAGRAPH LIST
    private static void AddParagraphList(
        ColumnDescriptor column,
        string? content)
    {
        if (string.IsNullOrWhiteSpace(content))
            return;

        var items = content.Split(
            new[] { '\n', '\r' },
            StringSplitOptions.RemoveEmptyEntries
        );

        foreach (var item in items)
        {
            column.Item()
                .Text(item.Trim())
                .FontSize(9.5f);
        }
    }

    // CONTACT TABLE
    private static void AddContactTable(
        ColumnDescriptor column,
        string? email,
        string? contact,
        string? website)
    {
        column.Item()
            .Table(table =>
            {
                table.ColumnsDefinition(columns =>
                {
                    columns.RelativeColumn(1);
                    columns.RelativeColumn(2);
                });

                AddContactRow(table, "Organization", "Codzskill");

                if (!string.IsNullOrWhiteSpace(email))
                    AddContactRow(table, "Email", email);

                if (!string.IsNullOrWhiteSpace(contact))
                    AddContactRow(table, "Contact", contact);

                if (!string.IsNullOrWhiteSpace(website))
                    AddContactRow(table, "Website", website);
            });
    }

    private static void AddContactRow(
        TableDescriptor table,
        string label,
        string value)
    {
        table.Cell()
            .BorderBottom(0.5f)
            .BorderColor(Colors.Grey.Lighten2)
            .PaddingVertical(6)
            .Text(label)
            .Bold()
            .FontSize(9);

        table.Cell()
            .BorderBottom(0.5f)
            .BorderColor(Colors.Grey.Lighten2)
            .PaddingVertical(6)
            .Text(value)
            .FontSize(9);
    }
}
