using CodzSkillLabs.Application.DTOs.CohortProject;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class CohortProjectController(ICohortProjectService cohortProjectService) : ControllerBase
    {
        [HttpPost("add-cohort-project")]
        public async Task<Result<CohortProjectResponse>> AddCohortProject(CohortProjectRequest model)
        {
            return await cohortProjectService.AddCohortProject(model);
        }

        [HttpPut("update-cohort-project")]
        public async Task<Result<CohortProjectResponse>> UpdateCohortProject(UpdateCohortProjectRequest model)
        {
            return await cohortProjectService.UpdateCohortProject(model);
        }

        [HttpDelete("delete-cohort-project/{id:guid}")]
        public async Task<Result<CohortProjectResponse>> DeleteCohortProjectById(Guid id)
        {
            return await cohortProjectService.DeleteCohortProjectById(id);
        }

        [HttpGet("all-cohorts-projects")]
        public async Task<Result<IEnumerable<CohortProjectResponse>>> GetCohortProjects()
        {
            return await cohortProjectService.GetCohortProjects();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<CohortProjectResponse>> GetCohortProjectById(Guid id)
        {
            return await cohortProjectService.GetCohortProjectById(id);
        }
    }
}
