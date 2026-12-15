
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Interfaces.IPdfService;
using CodzSkillLabs.Application.Interfaces.IService;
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
            environment.WebRootPath,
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
                page.Margin(40);
                page.DefaultTextStyle(x => x.FontSize(10));

                // Header with Logo
                page.Header().Column(column =>
                {
                    if (logo != null)
                    {
                        column.Item()
                            .AlignCenter()
                            .Height(60)
                            .Image(logo)
                            .FitArea();
                    }

                    column.Item()
                        .AlignCenter()
                        .Text("CODZSKILL LABS")
                        .FontSize(20)
                        .Bold()
                        .FontColor(Colors.Blue.Darken2);

                    column.Item()
                        .PaddingTop(8)
                        .LineHorizontal(1)
                        .LineColor(Colors.Grey.Lighten1);
                });

                page.Content().Column(column =>
                {
                    // Cover Details
                    column.Item()
                        .PaddingTop(60)
                        .AlignCenter()
                        .Text(courseName)
                        .FontSize(25)
                        .Bold()
                        .FontColor(Colors.Blue.Darken2);

                    column.Item()
                        .PaddingTop(15)
                        .AlignCenter()
                        .Text(cohortName)
                        .FontSize(16)
                        .SemiBold();

                    column.Item()
                        .PaddingTop(15)
                        .AlignCenter()
                        .Text($"{syllabus.DurationWeeks} Weeks | {syllabus.LearningHours} Learning Hours")
                        .FontSize(12);

                    column.Item().PageBreak();

                    // Course Overview
                    AddHeading(column, "Course Overview");
                    column.Item().Text(syllabus.CourseOverview);

                    AddHeading(column, "Target Audience");
                    column.Item().Text(syllabus.TargetAudience);

                    AddHeading(column, "Prerequisites");
                    column.Item().Text(syllabus.Prerequisites);

                    // Detailed Syllabus
                    AddHeading(column, "Detailed Course Syllabus");

                    foreach (var module in syllabus.Modules)
                    {
                        column.Item()
                            .PaddingTop(12)
                            .Text(module.ModuleName)
                            .FontSize(14)
                            .Bold()
                            .FontColor(Colors.Blue.Darken2);

                        foreach (var topic in module.Topics)
                        {
                            column.Item()
                                .PaddingTop(6)
                                .Text(topic.Title)
                                .Bold();

                            foreach (var subtopic in topic.Subtopics)
                            {
                                column.Item()
                                    .PaddingLeft(15)
                                    .Text($"• {subtopic}");
                            }
                        }
                    }

                    // Additional Sections
                    AddHeading(column, "Weekly Structure");
                    column.Item().Text(syllabus.WeeklyStructure);

                    AddHeading(column, "Capstone Projects");
                    column.Item().Text(syllabus.CapstoneProjects);

                    AddHeading(column, "Career & Placement Support");
                    column.Item().Text(syllabus.CareerSupport);

                    AddHeading(column, "Delivery Model");
                    column.Item().Text(syllabus.DeliveryModel);

                    // Contact Details
                    AddHeading(column, "Contact Information");
                    column.Item().Text($"Email: {syllabus.ContactEmail}");
                    column.Item().Text($"Phone: {syllabus.ContactNumber}");
                    column.Item().Text($"Website: {syllabus.Website}");
                });

                // Footer
                page.Footer().AlignCenter()
                    .Text("CodzSkill Labs | Industry-Ready Learning");
            });
        }).GeneratePdf();
    }

    private static void AddHeading(
        ColumnDescriptor column,
        string heading)
    {
        column.Item()
            .PaddingTop(20)
            .PaddingBottom(8)
            .Text(heading)
            .FontSize(17)
            .Bold()
            .FontColor(Colors.Blue.Darken2);
    }
}
