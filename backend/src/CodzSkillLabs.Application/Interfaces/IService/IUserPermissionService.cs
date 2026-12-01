using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IUserPermissionService
    {
        Task<Result<UserPermissionResponse>> CreateUserPermission(UserPermissionRequest model);

        Task<Result<IEnumerable<UserPermissionResponse>>> GetAllUserPermissions();

        Task<Result<UserPermissionResponse>> GetUserPermissionById(Guid id);

        Task<Result<UserPermissionResponse>> UpdateUserPermission(UserPermissionUpdateRequest model);

        Task<Result<UserPermissionResponse>> DeleteUserPermission(Guid id);
    }
}
