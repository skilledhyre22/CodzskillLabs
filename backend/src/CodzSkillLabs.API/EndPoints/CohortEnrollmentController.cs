using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class CohortEnrollmentController(ICohortEnrollmentService cohortEnrollmentService) : ControllerBase
    {
        [HttpPost("create-enrollment")]
        public async Task<Result<CohortEnrollmentResponse>> EnrollInCohortAsync(CohortEnrollmentRequest model)
        {
            return await cohortEnrollmentService.EnrollInCohortAsync(model);
        }

        [HttpGet("my-enrollments")]
        public async Task<Result<IEnumerable<MyCohortEnrollmentResponse>>> GetMyEnrollmentsAsync()
        {
            return await cohortEnrollmentService.GetMyEnrollmentsAsync();
        }

        [HttpGet("{enrollmentId:guid}")]
        public async Task<Result<CohortEnrollmentResponse>> GetEnrollmentByIdAsync(Guid enrollmentId)
        {
            return await cohortEnrollmentService.GetEnrollmentByIdAsync(enrollmentId);
        }

        [HttpPut("cancel-enrollment")]
        public async Task<Result<CohortEnrollmentResponse>> CancelEnrollmentAsync(CohortEnrollmentCancelRequest model)
        {
            return await cohortEnrollmentService.CancelEnrollmentAsync(model);
        }


        [HttpGet("all-enrollments")]
        public async Task<Result<IEnumerable<AllCohortEnrollmentResponse>>> GetAllEnrollmentsAsync()
        {
            return await cohortEnrollmentService.GetAllEnrollmentsAsync();
        }

        [HttpGet("enrollment-by-id/{enrollmentId:guid}")]
        public async Task<Result<AdminCohortEnrollmentDetailsResponse>>GetEnrollmentByIdForAdmin(Guid enrollmentId)
        {
            return await cohortEnrollmentService.GetEnrollmentByIdForAdmin(enrollmentId);
        }
    }
}
