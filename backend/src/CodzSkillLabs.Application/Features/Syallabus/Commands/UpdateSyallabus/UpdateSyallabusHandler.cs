using System.Text.Json;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Features.Syallabus.Commands.UpdateSyallabus;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using MediatR;

public class UpdateSyllabusHandler(
    ICohortRepository cohortRepository,
    IUnitOfWork unitOfWork
) : IRequestHandler<UpdateSyllabusCommand, Result<SyllabusResponse>>
{
    public async Task<Result<SyllabusResponse>> Handle(
        UpdateSyllabusCommand request,
        CancellationToken cancellationToken)
    {
        var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

        if (cohort is null)
        {
            return Result<SyllabusResponse>.Failure("Cohort not found", 404);
        }

        if (string.IsNullOrEmpty(cohort.Syllabus))
        {
            return Result<SyllabusResponse>.Failure("Syllabus not found", 404);
        }

        cohort.Syllabus = JsonSerializer.Serialize(request.model);

        await cohortRepository.UpdateAsync(cohort);

        var result = await unitOfWork.SaveChangesAsync();

        if (result <= 0)
        {
            return Result<SyllabusResponse>.Failure("Failed to update syllabus", 400);
        }

        var response = new SyllabusResponse
        {
            CohortId = cohort.Id,
            CourseOverview = request.model.CourseOverview,
            DurationWeeks = request.model.DurationWeeks,
            LearningHours = request.model.LearningHours,
            TargetAudience = request.model.TargetAudience,
            Prerequisites = request.model.Prerequisites,
            Modules = request.model.Modules,
            WeeklyStructure = request.model.WeeklyStructure,
            CapstoneProjects = request.model.CapstoneProjects,
            CareerSupport = request.model.CareerSupport,
            DeliveryModel = request.model.DeliveryModel,
            ContactEmail = request.model.ContactEmail,
            ContactNumber = request.model.ContactNumber,
            Website = request.model.Website
        };

        return Result<SyllabusResponse>.Success(
            response,
            "Syllabus updated successfully",
            200
        );
    }
}