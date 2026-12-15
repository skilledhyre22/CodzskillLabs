using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Queries.GetCohortTrainer;

public class GetCohortTrainerQueryHandler(
    ICohortRepository cohortRepository)
    : IRequestHandler<GetCohortTrainerQuery, Result<CohortTrainerResponse>>
{
    public async Task<Result<CohortTrainerResponse>> Handle(
        GetCohortTrainerQuery request,
        CancellationToken cancellationToken)
    {
        var response = await cohortRepository.GetCohortTrainer(request.cohortId);

        if (response is null)
        {
            return Result<CohortTrainerResponse>.Failure(
                "Cohort Not Found",
                404);
        }

        if (response.TrainerId is null)
        {
            return Result<CohortTrainerResponse>.Failure(
                "No Trainer Assigned To This Cohort",
                404);
        }

        return Result<CohortTrainerResponse>.Success(
            response,
            "Cohort Trainer Fetched Successfully",
            200);
    }
}