using CodzSkillLabs.Application.DTOs.CohortFaq;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class CohortFaqController(ICohortFaqService cohortFaqService):ControllerBase
    {
        [HttpPost("add-cohort-faq")]
        public async Task<Result<CohortFAQResponse>> AddCohortFAQ(CohortFAQRequest model)
        {
            return await cohortFaqService.AddCohortFAQ(model);
        }

        [HttpDelete("delete-cohort-faq/{id:guid}")]
        public async Task<Result<CohortFAQResponse>> DeleteCohortFAQById(Guid id)
        {
            return await cohortFaqService.DeleteCohortFAQById(id);
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<CohortFAQResponse>> GetCohortFAQById(Guid id)
        {
            return await cohortFaqService.GetCohortFAQById(id);
        }

        [HttpGet("all-cohort-faq")]
        public async Task<Result<IEnumerable<CohortFAQResponse>>> GetCohortFAQs()
        {
            return await cohortFaqService.GetCohortFAQs();
        }

        [HttpPut("update-cohort-faq")]
        public async Task<Result<CohortFAQResponse>> UpdateCohortFAQ(
            UpdateCohortFAQRequest model)
        {
            return await cohortFaqService.UpdateCohortFAQ(model);
        }
    }
}
