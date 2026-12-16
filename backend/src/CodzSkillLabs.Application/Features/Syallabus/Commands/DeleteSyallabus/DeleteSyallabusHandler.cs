using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.DeleteSyallabus
{
    public class DeleteSyllabusHandler(
        ICohortRepository cohortRepository,
        ISyallabusRepository syllabusRepository,
        IUnitOfWork unitOfWork
    ) : IRequestHandler<DeleteSyllabusCommand, Result<bool>>
    {
        public async Task<Result<bool>> Handle(
            DeleteSyllabusCommand request,
            CancellationToken cancellationToken)
        {
            var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

            if (cohort is null)
            {
                return Result<bool>.Failure("Cohort not found", 404);
            }

            var syllabus = await syllabusRepository.GetByCohortIdAsync(
                request.cohortId);

            if (syllabus is null)
            {
                return Result<bool>.Failure("Syllabus not found", 404);
            }

            await syllabusRepository.DeleteAsync(syllabus);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
            {
                return Result<bool>.Failure("Failed to delete syllabus", 400);
            }

            return Result<bool>.Success(
                true,
                "Syllabus deleted successfully",
                200);
        }
    }
}