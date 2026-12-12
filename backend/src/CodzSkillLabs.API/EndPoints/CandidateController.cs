using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CandidateController(ICandidateService candidateService) : ControllerBase
    {
        [HttpGet("get-candidate-profile")]
        public async Task<Result<CandidateResponse>> GetMyProfile()
        {
            return await candidateService.GetMyProfile();
        }
    }
}
