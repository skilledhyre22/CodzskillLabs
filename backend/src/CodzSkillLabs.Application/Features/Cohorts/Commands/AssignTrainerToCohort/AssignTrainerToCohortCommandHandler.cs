using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.AssignTrainerToCohort
{
    public class AssignTrainerToCohortCommandHandler(
    ICohortRepository cohortRepository,
    ITrainerRepository trainerRepository,
    IAuthRepository authRepository,
    IMapper mapper,
    IUnitOfWork unitOfWork)
    : IRequestHandler<AssignTrainerToCohortCommand, Result<AssignTrainerResponse>>
    {
        public async Task<Result<AssignTrainerResponse>> Handle(
            AssignTrainerToCohortCommand request,
            CancellationToken cancellationToken)
        {
            var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

            if (cohort is null)
            {
                return Result<AssignTrainerResponse>.Failure(
                    "Cohort Not Found", 404);
            }

            if (cohort.TrainerId is not null)
            {
                return Result<AssignTrainerResponse>.Failure(
                    "Trainer Already Assigned", 400);
            }

            var trainer = await trainerRepository.GetByIdAsync(request.trainerId);

            if (trainer is null)
            {
                return Result<AssignTrainerResponse>.Failure(
                    "Trainer Not Found", 404);
            }

            var user = await authRepository.GetByIdAsync(trainer.UserId);

            if (user is null)
            {
                return Result<AssignTrainerResponse>.Failure(
                    "Trainer User Not Found", 404);
            }

            cohort.TrainerId = trainer.Id;

            await cohortRepository.UpdateAsync(cohort);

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

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<AssignTrainerResponse>.Success(
                    response, "Trainer Assigned Successfully");
            }

            return Result<AssignTrainerResponse>.Failure(
                "There is a problem assigning trainer", 400);
        }
    }
}
