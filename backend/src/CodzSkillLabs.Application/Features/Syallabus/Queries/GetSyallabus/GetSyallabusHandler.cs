using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Features.Syallabus.Queries.GetSyallabus
{
    using System.Text.Json;
    using CodzSkillLabs.Application.DTOs.Syallabus;
    using CodzSkillLabs.Application.Interfaces.IRepository;
    using CodzSkillLabs.Application.Utility;
    using MediatR;

    public class GetSyllabusHandler(
        ICohortRepository cohortRepository
    ) : IRequestHandler<GetSyllabusQuery, Result<SyllabusResponse>>
    {
        public async Task<Result<SyllabusResponse>> Handle(
            GetSyllabusQuery request,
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

            var response = JsonSerializer.Deserialize<SyllabusResponse>(
                cohort.Syllabus
            );

            if (response is null)
            {
                return Result<SyllabusResponse>.Failure("Invalid syllabus data", 400);
            }

            response.CohortId = cohort.Id;

            return Result<SyllabusResponse>.Success(
                response,
                "Syllabus fetched successfully",
                200
            );
        }
    }
}
