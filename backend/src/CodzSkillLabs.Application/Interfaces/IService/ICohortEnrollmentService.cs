using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICohortEnrollmentService
    {
        Task<Result<CohortEnrollmentResponse>> EnrollInCohortAsync(CohortEnrollmentRequest model);

        Task<Result<IEnumerable<MyCohortEnrollmentResponse>>> GetMyEnrollmentsAsync();

        Task<Result<CohortEnrollmentResponse>> GetEnrollmentByIdAsync(Guid enrollmentId);

        Task<Result<CohortEnrollmentResponse>> CancelEnrollmentAsync(CohortEnrollmentCancelRequest model);

        Task<Result<IEnumerable<AllCohortEnrollmentResponse>>> GetAllEnrollmentsAsync();

        Task<Result<AdminCohortEnrollmentDetailsResponse>> GetEnrollmentByIdForAdmin(Guid enrollmentId);
    }
}
