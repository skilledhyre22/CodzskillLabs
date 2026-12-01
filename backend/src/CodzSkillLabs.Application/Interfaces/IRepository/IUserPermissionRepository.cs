using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface IUserPermissionRepository:IBaseRepository<UserPermission>
    {
        Task<IEnumerable<UserPermissionResponse>> GetAllUserPermissions();
        Task<UserPermissionResponse> GetUserPermissionById(Guid id);
    }
}
