using AutoMapper;
using CodzSkillLabs.Application.DTOs.CohortSchedule;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using static Google.Apis.Requests.BatchRequest;

namespace CodzSkillLabs.Application.Services
{
    public class CohortScheduleService(
        ICohortScheduleRepository cohortScheduleRepository,
        IMapper mapper,
        IUnitOfWork unitOfWork,
        ICohortRepository cohortRepository) : ICohortScheduleService
    {
        public async Task<Result<CohortScheduleResponse>> AddCohortSchedule(CohortScheduleRequest model)
        {
            var cohort = await cohortRepository.GetByIdAsync(model.CohortId);

            if (cohort is null)
            {
                return Result<CohortScheduleResponse>.Failure(
                    "Cohort Does Not Exist", 404);
            }

            var schedule = mapper.Map<CohortSchedule>(model);
            schedule.CohortId = cohort.Id;

            await cohortScheduleRepository.AddAsync(schedule);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = mapper.Map<CohortScheduleResponse>(schedule);

                return Result<CohortScheduleResponse>.Success(
                    response, "Cohort Schedule Created Successfully", 201);
            }

            return Result<CohortScheduleResponse>.Failure(
                "There is a problem saving Cohort Schedule", 400);
        }

        public async Task<Result<CohortScheduleResponse>> DeleteCohortScheduleById(Guid id)
        {
            var schedule = await cohortScheduleRepository.GetByIdAsync(id);

            if (schedule is null)
            {
                return Result<CohortScheduleResponse>.Failure(
                    "Cohort Schedule Not Found", 404);
            }

            var response = mapper.Map<CohortScheduleResponse>(schedule);

            await cohortScheduleRepository.DeleteAsync(schedule);
          var returnValue=  await unitOfWork.SaveChangesAsync();

            if(returnValue > 0)
            {
                return Result<CohortScheduleResponse>.Success(
                response, "Cohort Schedule Deleted Successfully");
            }

            return Result<CohortScheduleResponse>.Failure(
                "Their is an problem in deleteting Cohort Schedule",400);
        }

        public async Task<Result<CohortScheduleResponse>> GetCohortScheduleById(Guid id)
        {
            var schedule = await cohortScheduleRepository.GetByIdAsync(id);

            if (schedule is null)
            {
                return Result<CohortScheduleResponse>.Failure(
                    "Cohort Schedule Not Found", 404);
            }

            var response = mapper.Map<CohortScheduleResponse>(schedule);

            return Result<CohortScheduleResponse>.Success(
                response, "Cohort Schedule Retrieved Successfully");
        }

        public async Task<Result<IEnumerable<CohortScheduleResponse>>> GetCohortSchedules()
        {
            var schedules = await cohortScheduleRepository.GetAllAsync();

            if (schedules is null || !schedules.Any())
            {
                return Result<IEnumerable<CohortScheduleResponse>>.Failure(
                    "No Cohort Schedules Found", 404);
            }

            var response = mapper.Map<IEnumerable<CohortScheduleResponse>>(schedules);

            return Result<IEnumerable<CohortScheduleResponse>>.Success(
                response, "Cohort Schedules Retrieved Successfully");
        }

        public async Task<Result<CohortScheduleResponse>> UpdateCohortSchedule(
            UpdateCohortScheduleRequest model)
        {
            var schedule = await cohortScheduleRepository.GetByIdAsync(model.Id);

            if (schedule is null)
            {
                return Result<CohortScheduleResponse>.Failure(
                    "Cohort Schedule Not Found", 404);
            }

            mapper.Map(model, schedule);

            await cohortScheduleRepository.UpdateAsync(schedule);
           var returnvalue= await unitOfWork.SaveChangesAsync();
            if(returnvalue > 0)
            {
                var response = mapper.Map<CohortScheduleResponse>(schedule);

                return Result<CohortScheduleResponse>.Success(
                    response, "Cohort Schedule Updated Successfully");
            }
            return Result<CohortScheduleResponse>.Failure("Their is an problem in updating cohort schedule this time",400);

        }
    }
}
