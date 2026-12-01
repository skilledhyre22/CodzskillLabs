using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Permission;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IPermissionService
    {
        Task<Result<PermissionResponse>> CreatePermission(PermissionRequest model);
        Task<Result<PermissionResponse>> UpdatePermission(PermissionUpdateRequest model);
        Task<Result<PermissionResponse>> DeletePermission(Guid id);
        Task<Result<IEnumerable<PermissionResponse>>> GetAllPermissions();
        Task<Result<PermissionResponse>> GetPermissionById(Guid id);

    }
}
