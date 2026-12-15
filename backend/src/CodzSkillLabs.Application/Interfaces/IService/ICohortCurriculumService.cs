using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortCurriculum;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICohortCurriculumService
    {
        Task<Result<CohortCurriculumResponse>> AddCohortCurriculum(CohortCurriculumRequest model);
        Task<Result<CohortCurriculumResponse>> UpdateCohortCurriculum(UpdateCohortCurriculumRequest model);
        Task<Result<IEnumerable<CohortCurriculumResponse>>> GetCohortCurriculums();
        Task<Result<CohortCurriculumResponse>> GetCohortCurriculumById(Guid id);
        Task<Result<CohortCurriculumResponse>> DeleteCohortCurriculumById(Guid id);


    }
}
