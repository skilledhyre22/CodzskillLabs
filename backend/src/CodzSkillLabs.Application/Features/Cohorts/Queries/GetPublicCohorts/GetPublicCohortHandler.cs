using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Queries.GetPublicCohorts
{
    public class GetPublicCohortHandler(
       ICohortRepository cohortRepository)
       : IRequestHandler<GetPublicCohortsQuery, Result<IEnumerable<CohortResponse>>>
    {

        public async Task<Result<IEnumerable<CohortResponse>>> Handle(
            GetPublicCohortsQuery request,
            CancellationToken cancellationToken)
        {
            var cohorts = await cohortRepository.GetPublicCohorts(request.courseId);

            if (!cohorts.Any())
            {
                return Result<IEnumerable<CohortResponse>>.Success(
                    Enumerable.Empty<CohortResponse>(),
                    "No Cohorts Available",
                    200);
            }

            return Result<IEnumerable<CohortResponse>>.Success(
                cohorts,
                "Public Cohorts Fetched Successfully",
                200);
        }

    }
}
