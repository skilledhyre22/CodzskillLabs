using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface ICohortEnrollmentRepository:IBaseRepository<CohortEnrollment>
    {
        Task<IEnumerable<MyCohortEnrollmentResponse>> GetMyEnrollmentsAsync(Guid candidateId);

        Task<IEnumerable<AllCohortEnrollmentResponse>> GetAllEnrollmentsAsync();

        Task<AdminCohortEnrollmentDetailsResponse?> GetEnrollmentDetailsByIdAsync(
            Guid enrollmentId);
    }
}
