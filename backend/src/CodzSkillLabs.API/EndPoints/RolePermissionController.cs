using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class RolePermissionController(IRolePermissionService rolePermissionService) : ControllerBase
    {
        [HttpPost("create-role-permission")]
        public async Task<Result<IEnumerable<RolePermissionResponse>>> CreateRolePermission(RolePermissionRequest model)
        {
            return await rolePermissionService.CreateRolePermission(model);
        }

        [HttpGet("all-role-permissions")]
        public async Task<Result<IEnumerable<RolePermissionResponse>>> GetAllRolePermissions()
        {
            return await rolePermissionService.GetAllRolePermissions();
        }

        [HttpGet("{id:guid}")]
        public async Task<Result<RolePermissionResponse>> GetRolePermissionById(Guid id)
        {
            return await rolePermissionService.GetRolePermissionById(id);
        }

        [HttpPut("update-role-permission")]
        public async Task<Result<RolePermissionResponse>> UpdateRolePermission(RolePermissionUpdateRequest model)
        {
            return await rolePermissionService.UpdateRolePermission(model);
        }

        [HttpDelete("{id:guid}")]
        public async Task<Result<RolePermissionResponse>> DeleteRolePermission(Guid id)
        {
            return await rolePermissionService.DeleteRolePermission(id);
        }
    }
}
