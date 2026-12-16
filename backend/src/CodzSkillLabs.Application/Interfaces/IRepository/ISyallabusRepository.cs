using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Entitites.CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface ISyallabusRepository:IBaseRepository<Syllabus>
    {
        Task<Syllabus?> GetByCohortIdAsync(Guid cohortId);
    }
}
