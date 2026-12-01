using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserPermissionController(IUserPermissionService userPermissionService) : ControllerBase
    {
        [HttpPost("create-user-permission")]
        public async Task<Result<UserPermissionResponse>> CreateUserPermission(UserPermissionRequest model)
        {
            return await userPermissionService.CreateUserPermission(model);
        }

        [HttpGet("all-user-permissions")]
        public async Task<Result<IEnumerable<UserPermissionResponse>>> GetAllUserPermissions()
        {
            return await userPermissionService.GetAllUserPermissions();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<UserPermissionResponse>> GetUserPermissionById(Guid id)
        {
            return await userPermissionService.GetUserPermissionById(id);
        }

        [HttpDelete("{id:guid}")]
        public async Task<Result<UserPermissionResponse>> DeleteUserPermission(Guid id)
        {
            return await userPermissionService.DeleteUserPermission(id);
        }

        [HttpPut("update-user-permission")]
        public async Task<Result<UserPermissionResponse>> UpdateUserPermission(UserPermissionUpdateRequest model)
        {
            return await userPermissionService.UpdateUserPermission(model);
        }
    }
}
