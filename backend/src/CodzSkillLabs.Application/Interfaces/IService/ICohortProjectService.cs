using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortProject;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICohortProjectService
    {
        Task<Result<CohortProjectResponse>> AddCohortProject(CohortProjectRequest model);

        Task<Result<IEnumerable<CohortProjectResponse>>> GetCohortProjects();

        Task<Result<CohortProjectResponse>> GetCohortProjectById(Guid id);

        Task<Result<CohortProjectResponse>> UpdateCohortProject(UpdateCohortProjectRequest model);

        Task<Result<CohortProjectResponse>> DeleteCohortProjectById(Guid id);
    }
}
