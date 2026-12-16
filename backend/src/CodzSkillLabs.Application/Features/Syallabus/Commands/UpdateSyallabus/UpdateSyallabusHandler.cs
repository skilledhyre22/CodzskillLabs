using AutoMapper;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Features.Syallabus.Commands.UpdateSyallabus;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using MediatR;

public class UpdateSyllabusHandler(
    ICohortRepository cohortRepository,
    ISyallabusRepository syllabusRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper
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

        var syllabus = await syllabusRepository.GetByCohortIdAsync(
            request.cohortId);

        if (syllabus is null)
        {
            return Result<SyllabusResponse>.Failure("Syllabus not found", 404);
        }

        mapper.Map(request.model, syllabus);

        await syllabusRepository.UpdateAsync(syllabus);

        var result = await unitOfWork.SaveChangesAsync();

        if (result <= 0)
        {
            return Result<SyllabusResponse>.Failure(
                "Failed to update syllabus", 400);
        }

        var response = mapper.Map<SyllabusResponse>(syllabus);

        return Result<SyllabusResponse>.Success(
            response,
            "Syllabus updated successfully",
            200);
    }
}