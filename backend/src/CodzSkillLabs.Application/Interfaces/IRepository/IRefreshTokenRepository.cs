using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface IRefreshTokenRepository:IBaseRepository<RefreshToken>
    {
        Task<RefreshToken?> GetByToken(string token);
    }
}
