using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface IRolePermissionRepository:IBaseRepository<RolePermission>
    {
        Task<IEnumerable<RolePermissionResponse>> GetAllPermissionRoles();
        Task<RolePermissionResponse> GetPermissionRoleById(Guid id);
    }
}
