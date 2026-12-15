using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.CohortCurriculum;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using static Google.Apis.Requests.BatchRequest;

namespace CodzSkillLabs.Application.Services
{
    public class CohortCurriculumService(ICohortCurriculumRepository cohortCurriculumRepository,IMapper mapper,IUnitOfWork unitOfWork,ICohortRepository cohortRepository) : ICohortCurriculumService
    {
        public async Task<Result<CohortCurriculumResponse>> AddCohortCurriculum(CohortCurriculumRequest model)
        {
            var cohort = await cohortRepository.GetByIdAsync(model.CohortId);
            if(cohort is null)
            {
                return Result<CohortCurriculumResponse>.Failure("Cohort doesnot exists", 404);
            }
            var cohortCurriculum = mapper.Map<CohortCurriculum>(model);
            cohortCurriculum.CohortId = model.CohortId;
            await cohortCurriculumRepository.AddAsync(cohortCurriculum);
            var returnValue = await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {
                var response = mapper.Map<CohortCurriculumResponse>(cohortCurriculum);
                return Result<CohortCurriculumResponse>.Success(response, "CohortCurriculum Created Successfully", 201);
            }
            return Result<CohortCurriculumResponse>.Failure("Their is an problem in saving cohortcurriculum this time...",400);
        }

        public async Task<Result<CohortCurriculumResponse>> DeleteCohortCurriculumById(Guid id)
        {
            var curriculum = await cohortCurriculumRepository.GetByIdAsync(id);

            if (curriculum is null)
            {
                return Result<CohortCurriculumResponse>.Failure(
                    "Cohort Curriculum Not Found", 404);
            }

            var response = mapper.Map<CohortCurriculumResponse>(curriculum);

            await cohortCurriculumRepository.DeleteAsync(curriculum);

          var returnValue=  await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {

                return Result<CohortCurriculumResponse>.Success(
                    response, "Cohort Curriculum Deleted Successfully");
            }

            return Result<CohortCurriculumResponse>.Failure("Their is a problem in deleting cohortcurriculum",400);
        }

        public async Task<Result<CohortCurriculumResponse>> GetCohortCurriculumById(Guid id)
        {
            var curriculum = await cohortCurriculumRepository.GetByIdAsync(id);

            if (curriculum is null)
            {
                return Result<CohortCurriculumResponse>.Failure(
                    "Cohort Curriculum Not Found", 404);
            }

            var response = mapper.Map<CohortCurriculumResponse>(curriculum);

            return Result<CohortCurriculumResponse>.Success(
                response, "Cohort Curriculum Retrieved Successfully");
        }

        public async Task<Result<IEnumerable<CohortCurriculumResponse>>> GetCohortCurriculums()
        {
            var cohortCurriculums = await cohortCurriculumRepository.GetAllAsync();

            if (cohortCurriculums is null || !cohortCurriculums.Any())
            {
                return Result<IEnumerable<CohortCurriculumResponse>>.Failure(
                    "No Cohort Curriculums Found",
                    404
                );
            }

            var response = mapper.Map<IEnumerable<CohortCurriculumResponse>>(cohortCurriculums);

            return Result<IEnumerable<CohortCurriculumResponse>>.Success(
                response,
                "Cohort Curriculums Retrieved Successfully"
            );
        }

        public async Task<Result<CohortCurriculumResponse>> UpdateCohortCurriculum(UpdateCohortCurriculumRequest model)
        {
            var curriculum = await cohortCurriculumRepository.GetByIdAsync(model.Id);

            if (curriculum is null)
            {
                return Result<CohortCurriculumResponse>.Failure(
                    "Cohort Curriculum Not Found", 404);
            }

            mapper.Map(model, curriculum);

            await cohortCurriculumRepository.UpdateAsync(curriculum);

            var response = mapper.Map<CohortCurriculumResponse>(curriculum);

           var returnValue = await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {
                return Result<CohortCurriculumResponse>.Success(
                response, "Cohort Curriculum Updated Successfully");
            }
            return Result<CohortCurriculumResponse>.Failure(
                "Their is an error in updating this functionality try again later..",400);
        }
    }
}
