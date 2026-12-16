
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
        var logoPath = Path.Combine(
            environment.WebRootPath ?? string.Empty,
            "images",
            "codzskill-logo.png"
        );

        var logo = File.Exists(logoPath)
            ? File.ReadAllBytes(logoPath)
            : null;

        return Document.Create(document =>
        {
            document.Page(page =>
            {
                page.Size(PageSizes.A4);
                page.MarginHorizontal(40);
                page.MarginVertical(35);

                page.DefaultTextStyle(x =>
     x.FontFamily("Lato")
      .FontSize(10)
      .FontColor(Colors.Grey.Darken3));

                // HEADER
                page.Header().Column(header =>
                {
                    header.Item().Row(row =>
                    {
                        if (logo != null)
                        {
                            row.ConstantItem(55)
                                .Height(45)
                                .Image(logo)
                                .FitArea();
                        }

                        row.RelativeItem()
                            .PaddingLeft(10)
                            .AlignMiddle()
                            .Column(col =>
                            {
                                col.Item()
                                    .Text("CODZSKILL LABS")
                                    .FontSize(17)
                                    .Bold()
                                    .FontColor(Colors.Blue.Darken2);

                                col.Item()
                                    .Text("LEARN • BUILD • GROW")
                                    .FontSize(8)
                                    .FontColor(Colors.Grey.Darken1);
                            });
                    });

                    header.Item()
                        .PaddingTop(10)
                        .LineHorizontal(1)
                        .LineColor(Colors.Grey.Lighten1);
                });

                // CONTENT
                page.Content().Column(column =>
                {
                    // COVER PAGE
                    column.Item()
                        .Height(620)
                        .AlignMiddle()
                        .Column(cover =>
                        {
                            cover.Item()
                                .AlignCenter()
                                .Text("COURSE CURRICULUM")
                                .FontSize(12)
                                .Bold()
                                .FontColor(Colors.Blue.Medium);

                            cover.Item()
                                .PaddingTop(25)
                                .AlignCenter()
                                .Text(courseName)
                                .FontSize(27)
                                .Bold()
                                .FontColor(Colors.Blue.Darken2);

                            cover.Item()
                                .PaddingTop(15)
                                .AlignCenter()
                                .Text(cohortName)
                                .FontSize(17)
                                .SemiBold()
                                .FontColor(Colors.Grey.Darken2);

                            cover.Item()
                                .PaddingTop(30)
                                .AlignCenter()
                                .Width(100)
                                .LineHorizontal(3)
                                .LineColor(Colors.Blue.Medium);

                            cover.Item()
                                .PaddingTop(30)
                                .Background(Colors.Grey.Lighten4)
                                .Padding(20)
                                .Row(row =>
                                {
                                    row.RelativeItem().Column(col =>
                                    {
                                        col.Item().AlignCenter()
                                            .Text("DURATION")
                                            .FontSize(9)
                                            .Bold()
                                            .FontColor(Colors.Grey.Darken1);

                                        col.Item().PaddingTop(8).AlignCenter()
                                            .Text($"{syllabus.DurationWeeks} Weeks")
                                            .FontSize(18)
                                            .Bold()
                                            .FontColor(Colors.Blue.Darken2);
                                    });

                                    row.ConstantItem(1)
                                        .Height(45)
                                        .Background(Colors.Grey.Lighten1);

                                    row.RelativeItem().Column(col =>
                                    {
                                        col.Item().AlignCenter()
                                            .Text("LEARNING HOURS")
                                            .FontSize(9)
                                            .Bold()
                                            .FontColor(Colors.Grey.Darken1);

                                        col.Item().PaddingTop(8).AlignCenter()
                                            .Text($"{syllabus.LearningHours} Hours")
                                            .FontSize(18)
                                            .Bold()
                                            .FontColor(Colors.Blue.Darken2);
                                    });
                                });

                            cover.Item()
                                .PaddingTop(45)
                                .AlignCenter()
                                .Text("Your journey towards industry-ready skills starts here.")
                                .FontSize(11)
                                .Italic()
                                .FontColor(Colors.Grey.Darken1);
                        });

                    column.Item().PageBreak();

                    // COURSE OVERVIEW
                    AddHeading(column, "01. Course Overview");

                    column.Item()
                        .Background(Colors.Grey.Lighten4)
                        .Padding(15)
                        .Text(syllabus.CourseOverview);

                    // TARGET AUDIENCE
                    AddHeading(column, "02. Target Audience");

                    column.Item().Text(syllabus.TargetAudience);

                    // PREREQUISITES
                    AddHeading(column, "03. Prerequisites");

                    column.Item().Text(syllabus.Prerequisites);

                    // DETAILED SYLLABUS
                    AddHeading(column, "04. Detailed Course Syllabus");

                    foreach (var module in syllabus.Modules)
                    {
                        column.Item()
                            .PaddingTop(12)
                            .Border(1)
                            .BorderColor(Colors.Grey.Lighten2)
                            .Background(Colors.Grey.Lighten4)
                            .Padding(12)
                            .Column(moduleColumn =>
                            {
                                moduleColumn.Item()
                                    .Text(module.ModuleName)
                                    .FontSize(14)
                                    .Bold()
                                    .FontColor(Colors.Blue.Darken2);

                                foreach (var topic in module.Topics)
                                {
                                    moduleColumn.Item()
                                        .PaddingTop(10)
                                        .Text(topic.Title)
                                        .FontSize(11)
                                        .Bold();

                                    foreach (var subtopic in topic.Subtopics)
                                    {
                                        moduleColumn.Item()
                                            .PaddingLeft(15)
                                            .PaddingTop(4)
                                            .Text($"•  {subtopic}")
                                            .FontSize(9)
                                            .FontColor(Colors.Grey.Darken2);
                                    }
                                }
                            });
                    }

                    // WEEKLY STRUCTURE
                    AddHeading(column, "05. Weekly Structure");

                    AddContentCard(column, syllabus.WeeklyStructure);

                    // CAPSTONE PROJECTS
                    AddHeading(column, "06. Capstone Projects");

                    AddContentCard(column, syllabus.CapstoneProjects);

                    // CAREER SUPPORT
                    AddHeading(column, "07. Career & Placement Support");

                    AddContentCard(column, syllabus.CareerSupport);

                    // DELIVERY MODEL
                    AddHeading(column, "08. Delivery Model");

                    AddContentCard(column, syllabus.DeliveryModel);

                    // CONTACT INFORMATION
                    AddHeading(column, "09. Contact Information");

                    column.Item()
                        .Border(1)
                        .BorderColor(Colors.Grey.Lighten2)
                        .Padding(15)
                        .Column(contact =>
                        {
                            contact.Item()
                                .Text($"Email: {syllabus.ContactEmail}");

                            contact.Item()
                                .PaddingTop(7)
                                .Text($"Phone: {syllabus.ContactNumber}");

                            contact.Item()
                                .PaddingTop(7)
                                .Text($"Website: {syllabus.Website}");
                        });
                });

                // FOOTER
                page.Footer()
                    .PaddingTop(10)
                    .BorderTop(1)
                    .BorderColor(Colors.Grey.Lighten1)
                    .Row(row =>
                    {
                        row.RelativeItem()
                            .AlignMiddle()
                            .Text("CodzSkill Labs | Industry-Ready Learning")
                            .FontSize(8)
                            .FontColor(Colors.Grey.Darken1);

                        row.ConstantItem(100)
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

    private static void AddHeading(
        ColumnDescriptor column,
        string heading)
    {
        column.Item()
            .PaddingTop(22)
            .PaddingBottom(9)
            .Background(Colors.Blue.Lighten5)
            .Padding(10)
            .Text(heading)
            .FontSize(14)
            .Bold()
            .FontColor(Colors.Blue.Darken2);
    }

    private static void AddContentCard(
        ColumnDescriptor column,
        string content)
    {
        column.Item()
            .Border(1)
            .BorderColor(Colors.Grey.Lighten2)
            .Padding(12)
            .Text(content);
    }
}
