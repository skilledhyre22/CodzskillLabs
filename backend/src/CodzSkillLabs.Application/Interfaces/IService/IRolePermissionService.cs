using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IRolePermissionService
    {
        Task<Result<IEnumerable<RolePermissionResponse>>> CreateRolePermission(RolePermissionRequest model);

        Task<Result<IEnumerable<RolePermissionResponse>>> GetAllRolePermissions();

        Task<Result<RolePermissionResponse>> UpdateRolePermission(RolePermissionUpdateRequest model);

        Task<Result<RolePermissionResponse>> GetRolePermissionById(Guid id);

        Task<Result<RolePermissionResponse>> DeleteRolePermission(Guid id);)
    }
}
