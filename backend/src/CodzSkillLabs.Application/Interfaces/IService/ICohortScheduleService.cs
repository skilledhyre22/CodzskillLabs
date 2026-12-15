using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortSchedule;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICohortScheduleService
    {
        Task<Result<CohortScheduleResponse>> AddCohortSchedule(CohortScheduleRequest model);

        Task<Result<IEnumerable<CohortScheduleResponse>>> GetCohortSchedules();

        Task<Result<CohortScheduleResponse>> GetCohortScheduleById(Guid id);

        Task<Result<CohortScheduleResponse>> UpdateCohortSchedule(UpdateCohortScheduleRequest model);

        Task<Result<CohortScheduleResponse>> DeleteCohortScheduleById(Guid id);
    }
}
