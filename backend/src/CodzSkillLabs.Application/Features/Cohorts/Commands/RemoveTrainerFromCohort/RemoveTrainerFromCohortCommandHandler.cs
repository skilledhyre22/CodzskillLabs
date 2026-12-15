using AutoMapper;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.RemoveTrainerFromCohort
{
    public class RemoveTrainerFromCohortCommandHandler(
        ICohortRepository cohortRepository,
        ITrainerRepository trainerRepository,
        IAuthRepository authRepository,
        IMapper mapper,
        IUnitOfWork unitOfWork)
        : IRequestHandler<RemoveTrainerFromCohortCommand, Result<AssignTrainerResponse>>
    {
        public async Task<Result<AssignTrainerResponse>> Handle(
            RemoveTrainerFromCohortCommand request,
            CancellationToken cancellationToken)
        {
            var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

            if (cohort is null)
            {
                return Result<AssignTrainerResponse>.Failure("Cohort Not Found", 404);
            }

            if (cohort.TrainerId is null)
            {
                return Result<AssignTrainerResponse>.Failure("No Trainer Assigned To This Cohort", 400);
            }

            var trainer = await trainerRepository.GetByIdAsync(cohort.TrainerId.Value);

            if (trainer is null)
            {
                return Result<AssignTrainerResponse>.Failure("Trainer Not Found", 404);
            }

            var user = await authRepository.GetByIdAsync(trainer.UserId);

            if (user is null)
            {
                return Result<AssignTrainerResponse>.Failure("Trainer User Not Found", 404);
            }

            var response = mapper.Map<AssignTrainerResponse>(trainer);

            response.CohortId = cohort.Id;
            response.CohortName = cohort.Name;
            response.TrainerId = trainer.Id;
            response.TrainerName = user.FirstName + " " + user.LastName;
            response.TrainerEmail = user.Email;
            response.PrimarySkill = trainer.PrimarySkill;
            response.YearsOfExperience = trainer.YearsOfExperience;
            response.Designation = trainer.Designation;
            response.Bio = trainer.Bio;

            cohort.TrainerId = null;

            await cohortRepository.UpdateAsync(cohort);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<AssignTrainerResponse>.Success(
                    response, "Trainer Removed From Cohort Successfully");
            }

            return Result<AssignTrainerResponse>.Failure(
                "There is a problem removing trainer from cohort", 400);
        }
    }
}