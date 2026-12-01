using CodzSkillLabs.Application.DTOs.Permission;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class PermissionController(IPermissionService permissionService) : ControllerBase
    {
        [HttpPost("create-permission")]
        public async Task<Result<PermissionResponse>> CreatePermission(PermissionRequest model)
        {
            return await permissionService.CreatePermission(model);
        }

        [HttpGet("all-permissions")]
        public async Task<Result<IEnumerable<PermissionResponse>>> GetAllPermissions()
        {
            return await permissionService.GetAllPermissions();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<PermissionResponse>> GetPermissionById(Guid id)
        {
            return await permissionService.GetPermissionById(id);
        }

        [HttpDelete("{id:guid}")]
        public async Task<Result<PermissionResponse>> DeletePermission(Guid id)
        {
            return await permissionService.DeletePermission(id);
        }

        [HttpPut("update-permission")]
        public async Task<Result<PermissionResponse>> UpdatePermission(PermissionUpdateRequest model)
        {
            return await permissionService.UpdatePermission(model);
        }
    }
}
