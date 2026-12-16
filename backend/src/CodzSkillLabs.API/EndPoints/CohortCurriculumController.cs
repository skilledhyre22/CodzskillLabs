using CodzSkillLabs.Application.DTOs.CohortCurriculum;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class CohortCurriculumController(ICohortCurriculumService cohortCurriculumService) : ControllerBase
    {
        [HttpPost("add-cohort-curriculum")]
        public async Task<Result<CohortCurriculumResponse>> AddCohortCurriculum([FromBody]CohortCurriculumRequest model)
        {
            return await cohortCurriculumService.AddCohortCurriculum(model);
        }

        [HttpGet("all-cohort-curriculums")]
        public async Task<Result<IEnumerable<CohortCurriculumResponse>>> GetCohortCurriculums()
        {
            return await cohortCurriculumService.GetCohortCurriculums();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<CohortCurriculumResponse>> GetCohortCurriculumById(Guid id)
        {
            return await cohortCurriculumService.GetCohortCurriculumById(id);
        }
        [HttpPut("update-cohort-curriculum")]
        public async Task<Result<CohortCurriculumResponse>> UpdateCohortCurriculum(UpdateCohortCurriculumRequest model)
        {
            return await cohortCurriculumService.UpdateCohortCurriculum(model);
        }

        [HttpDelete("delete-cohort-curriculum/{id:guid}")]
        public async Task<Result<CohortCurriculumResponse>> DeleteCohortCurriculumById(Guid id)
        {
            return await cohortCurriculumService.DeleteCohortCurriculumById(id);
        }
    }
}
