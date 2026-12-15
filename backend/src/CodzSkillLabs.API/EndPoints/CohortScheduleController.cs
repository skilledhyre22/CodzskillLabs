using CodzSkillLabs.Application.DTOs.CohortSchedule;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class CohortScheduleController(ICohortScheduleService cohortScheduleService) : ControllerBase
    {
        [HttpPost("add-cohort-schedule")]
        public async Task<Result<CohortScheduleResponse>> AddCohortSchedule(CohortScheduleRequest model)
        {
            return await cohortScheduleService.AddCohortSchedule(model);
        }

        [HttpGet("all-cohort-schedules")]
        public async Task<Result<IEnumerable<CohortScheduleResponse>>> GetCohortSchedules()
        {
            return await cohortScheduleService.GetCohortSchedules();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<CohortScheduleResponse>> GetCohortScheduleById(Guid id)
        {
            return await cohortScheduleService.GetCohortScheduleById(id);
        }

        [HttpPut("update-cohort-schedule")]
        public async Task<Result<CohortScheduleResponse>> UpdateCohortSchedule(UpdateCohortScheduleRequest model)
        {
            return await cohortScheduleService.UpdateCohortSchedule(model);
        }

        [HttpDelete("delete-cohort-schedule/{id:guid}")]
        public async Task<Result<CohortScheduleResponse>> DeleteCohortScheduleById(Guid id)
        {
            return await cohortScheduleService.DeleteCohortScheduleById(id);
        }
    }
}
