
using AutoMapper;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Syallabus.Queries.GetSyallabus
{
    public class GetSyllabusHandler(
        ICohortRepository cohortRepository,
        ISyallabusRepository syllabusRepository,
        IMapper mapper
    ) : IRequestHandler<GetSyllabusQuery, Result<SyllabusResponse>>
    {
        public async Task<Result<SyllabusResponse>> Handle(
            GetSyllabusQuery request,
            CancellationToken cancellationToken)
        {
            var cohort = await cohortRepository.GetByIdAsync(
                request.cohortId);

            if (cohort is null)
            {
                return Result<SyllabusResponse>.Failure(
                    "Cohort not found", 404);
            }

            var syllabus = await syllabusRepository.GetByCohortIdAsync(
                request.cohortId);

            if (syllabus is null)
            {
                return Result<SyllabusResponse>.Failure(
                    "No syllabus available for this cohort.", 404);
            }

            var response = mapper.Map<SyllabusResponse>(syllabus);

            return Result<SyllabusResponse>.Success(
                response,
                "Syllabus fetched successfully",
                200);
        }
    }
}
