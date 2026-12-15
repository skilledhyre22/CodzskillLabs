using AutoMapper;
using CodzSkillLabs.Application.DTOs.CohortProject;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using static Google.Apis.Requests.BatchRequest;

namespace CodzSkillLabs.Application.Services
{
    public class CohortProjectService(
        ICohortProjectRepository cohortProjectRepository,
        IMapper mapper,
        IUnitOfWork unitOfWork,
        ICohortRepository cohortRepository) : ICohortProjectService
    {
        public async Task<Result<CohortProjectResponse>> AddCohortProject(CohortProjectRequest model)
        {
            var cohort = await cohortRepository.GetByIdAsync(model.CohortId);

            if (cohort is null)
            {
                return Result<CohortProjectResponse>.Failure(
                    "Cohort Does Not Exist", 404);
            }

            var project = mapper.Map<CohortProject>(model);

            project.CohortId= cohort.Id;

            await cohortProjectRepository.AddAsync(project);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = mapper.Map<CohortProjectResponse>(project);

                return Result<CohortProjectResponse>.Success(
                    response, "Cohort Project Created Successfully", 201);
            }

            return Result<CohortProjectResponse>.Failure(
                "There is a problem saving Cohort Project", 400);
        }

        public async Task<Result<CohortProjectResponse>> DeleteCohortProjectById(Guid id)
        {
            var project = await cohortProjectRepository.GetByIdAsync(id);

            if (project is null)
            {
                return Result<CohortProjectResponse>.Failure(
                    "Cohort Project Not Found", 404);
            }

            var response = mapper.Map<CohortProjectResponse>(project);

            await cohortProjectRepository.DeleteAsync(project);
           var returnValue= await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {
                return Result<CohortProjectResponse>.Success(
               response, "Cohort Project Deleted Successfully");
            }
            return Result<CohortProjectResponse>.Failure(
                "Their is an error in deleting project",400);
        }

        public async Task<Result<CohortProjectResponse>> GetCohortProjectById(Guid id)
        {
            var project = await cohortProjectRepository.GetByIdAsync(id);

            if (project is null)
            {
                return Result<CohortProjectResponse>.Failure(
                    "Cohort Project Not Found", 404);
            }

            var response = mapper.Map<CohortProjectResponse>(project);

            return Result<CohortProjectResponse>.Success(
                response, "Cohort Project Retrieved Successfully");
        }

        public async Task<Result<IEnumerable<CohortProjectResponse>>> GetCohortProjects()
        {
            var projects = await cohortProjectRepository.GetAllAsync();

            if (projects is null || !projects.Any())
            {
                return Result<IEnumerable<CohortProjectResponse>>.Failure(
                    "No Cohort Projects Found", 404);
            }

            var response = mapper.Map<IEnumerable<CohortProjectResponse>>(projects);

            return Result<IEnumerable<CohortProjectResponse>>.Success(
                response, "Cohort Projects Retrieved Successfully");
        }

        public async Task<Result<CohortProjectResponse>> UpdateCohortProject(
            UpdateCohortProjectRequest model)
        {
            var project = await cohortProjectRepository.GetByIdAsync(model.Id);

            if (project is null)
            {
                return Result<CohortProjectResponse>.Failure(
                    "Cohort Project Not Found", 404);
            }

            mapper.Map(model, project);

            await cohortProjectRepository.UpdateAsync(project);
           var returnValue = await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {
                var response = mapper.Map<CohortProjectResponse>(project);

                return Result<CohortProjectResponse>.Success(
                    response, "Cohort Project Updated Successfully");
            }

            return Result<CohortProjectResponse>.Failure(
                "Their is an error in updating Cohort Project this time...",400);

        }
    }
}