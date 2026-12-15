using MediatR;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.ToggleCohortVisibility;

public class ToggleCohortVisibilityCommandHandler(
    ICohortRepository cohortRepository,
    IUnitOfWork unitOfWork)
    : IRequestHandler<ToggleCohortVisibilityCommand, Result<bool>>
{
    public async Task<Result<bool>> Handle(
        ToggleCohortVisibilityCommand request,
        CancellationToken cancellationToken)
    {
        var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

        if (cohort is null)
        {
            return Result<bool>.Failure("Cohort Not Found", 404);
        }

        if (cohort.Status != CohortStatus.Published)
        {
            return Result<bool>.Failure(
                "Only Approved Cohorts Can Be Made Public",
                400);
        }

        cohort.IsPublic = !cohort.IsPublic;

        await cohortRepository.UpdateAsync(cohort);

        var returnValue = await unitOfWork.SaveChangesAsync();

        if (returnValue > 0)
        {
            return Result<bool>.Success(
                cohort.IsPublic,
                cohort.IsPublic
                    ? "Cohort Made Public Successfully"
                    : "Cohort Made Private Successfully",
                200);
        }

        return Result<bool>.Failure("Failed To Update Cohort Visibility", 400);
    }
}