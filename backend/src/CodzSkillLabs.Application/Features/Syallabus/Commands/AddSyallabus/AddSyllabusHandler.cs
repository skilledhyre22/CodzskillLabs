using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.AddSyallabus
{
    using System.Text.Json;
    using AutoMapper;
    using CodzSkillLabs.Application.DTOs.Syallabus;
    using CodzSkillLabs.Application.Interfaces.IRepository;
    using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
    using CodzSkillLabs.Application.Utility;
    using MediatR;

    public class AddSyllabusCommandHandler(
        ICohortRepository cohortRepository,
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

            if (!string.IsNullOrEmpty(cohort.Syllabus))
            {
                return Result<SyllabusResponse>.Failure("Syllabus already exists", 400);
            }

            cohort.Syllabus = JsonSerializer.Serialize(request.model);

            await cohortRepository.UpdateAsync(cohort);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
            {
                return Result<SyllabusResponse>.Failure("Failed to add syllabus", 400);
            }

            var response = mapper.Map<SyllabusResponse>(request.model);
            response.CohortId = cohort.Id;

            return Result<SyllabusResponse>.Success(response, "Syllabus added successfully", 200);
        }
    }
}
