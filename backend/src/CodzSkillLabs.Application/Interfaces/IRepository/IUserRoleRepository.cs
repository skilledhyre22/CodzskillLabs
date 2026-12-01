using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface IUserRoleRepository:IBaseRepository<UserRole>
    {
        Task<UserRole?> GetUserRole(Guid userId);

        Task<UserRole?> GetUserRole(Guid userId, Guid roleId);

        Task<int> CountUsersByRole(Guid roleId);
    }
}
