using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites.CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class SyallabusRepository(CodzSkillLabsDbContext context) : BaseRepository<Syllabus>(context), ISyallabusRepository
    {
        public async Task<Syllabus?> GetByCohortIdAsync(Guid cohortId)
        {
            return await context.Syllabuses
                .FirstOrDefaultAsync(x => x.CohortId == cohortId);
        }
    }
}
