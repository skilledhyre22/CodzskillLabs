using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class RefreshTokenRepository(CodzSkillLabsDbContext context) : BaseRepository<RefreshToken>(context), IRefreshTokenRepository
    {
        public async Task<RefreshToken?> GetByToken(string token)
        {
            return await context.RefreshTokens
                .FirstOrDefaultAsync(x => x.Token == token);
        }
    }
}
