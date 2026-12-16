using AutoMapper;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Entitites.CodzSkillLabs.Domain.Entitites;
using MediatR;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.AddSyallabus
{
    public class AddSyllabusCommandHandler(
        ICohortRepository cohortRepository,
        ISyallabusRepository syllabusRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper
    ) : IRequestHandler<AddSyllabusCommand, Result<SyllabusResponse>>
    {
        public async Task<Result<SyllabusResponse>> Handle(
            AddSyllabusCommand request,
            CancellationToken cancellationToken)
        {
            var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

            if (cohort is null)
            {
                return Result<SyllabusResponse>.Failure("Cohort not found", 404);
            }

            var existingSyllabus = await syllabusRepository
                .GetByCohortIdAsync(request.cohortId);

            if (existingSyllabus is not null)
            {
                return Result<SyllabusResponse>.Failure(
                    "Syllabus already exists", 400);
            }

            var syllabus = mapper.Map<Syllabus>(request.model);

            syllabus.CohortId = cohort.Id;

            await syllabusRepository.AddAsync(syllabus);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
            {
                return Result<SyllabusResponse>.Failure(
                    "Failed to add syllabus", 400);
            }

            var response = mapper.Map<SyllabusResponse>(syllabus);

            return Result<SyllabusResponse>.Success(
                response,
                "Syllabus added successfully",
                200);
        }
    }
}