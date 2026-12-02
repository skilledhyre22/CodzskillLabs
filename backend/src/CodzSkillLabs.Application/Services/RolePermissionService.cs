using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Services
{
    public class RolePermissionService(IRolePermissionRepository rolePermissionRepository,IUnitOfWork unitOfWork,IMapper mapper,IPermissionRepository permissionRepository,IRoleRepository roleRepository):IRolePermissionService
    {
        public async Task<Result<IEnumerable<RolePermissionResponse>>> CreateRolePermission(
    RolePermissionRequest model)
        {
            if (model.RoleId == Guid.Empty ||
                model.PermissionIds == null ||
                !model.PermissionIds.Any())
            {
                return Result<IEnumerable<RolePermissionResponse>>.Failure(
                    "Invalid RoleId or PermissionIds", 400);
            }

            var role = await roleRepository.GetByIdAsync(model.RoleId);

            if (role is null)
                return Result<IEnumerable<RolePermissionResponse>>.Failure(
                    "Role Not Found", 404);

            var permissionIds = model.PermissionIds.Distinct().ToList();

            if (permissionIds.Any(x => x == Guid.Empty))
                return Result<IEnumerable<RolePermissionResponse>>.Failure(
                    "Invalid PermissionId", 400);

            var permissionList = new List<Permission>();

            // Validate permissions and duplicate mappings
            foreach (var permissionId in permissionIds)
            {
                var permission = await permissionRepository.GetByIdAsync(permissionId);

                if (permission is null)
                    return Result<IEnumerable<RolePermissionResponse>>.Failure(
                        $"Permission Not Found: {permissionId}", 404);

                var isExists = await rolePermissionRepository.FirstOrDefaultAsync(
                    x => x.RoleId == model.RoleId &&
                         x.PermissionId == permissionId);

                if (isExists is not null)
                    return Result<IEnumerable<RolePermissionResponse>>.Failure(
                        $"Permission Already Assigned: {permission.Name}", 400);

                permissionList.Add(permission);
            }

            var responses = new List<RolePermissionResponse>();

            // Create mappings
            foreach (var permission in permissionList)
            {
                var rolePermission = new RolePermission
                {
                    RoleId = model.RoleId,
                    PermissionId = permission.Id
                };

                await rolePermissionRepository.AddAsync(rolePermission);

                var response = mapper.Map<RolePermissionResponse>(rolePermission);

                response.RoleName = role.Name;
                response.PermissionName = permission.Name;

                responses.Add(response);
            }

            var result = await unitOfWork.SaveChangesAsync();

            if (result > 0)
            {
                return Result<IEnumerable<RolePermissionResponse>>.Success(
                    responses,
                    "Permissions Assigned To Role Successfully", 201);
            }

            return Result<IEnumerable<RolePermissionResponse>>.Failure(
                "Error In Assigning Permissions To Role", 400);
        }

        public async Task<Result<RolePermissionResponse>> DeleteRolePermission(Guid id)
        {
            var rolePermission = await rolePermissionRepository.GetByIdAsync(id);

            if (rolePermission is null)
            {
                return Result<RolePermissionResponse>.Failure(
                    "Role Permission Not Found", 404);
            }

            var response = await rolePermissionRepository.GetPermissionRoleById(id);

            await rolePermissionRepository.DeleteByIdAsync(id);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<RolePermissionResponse>.Success(
                    response!, "Role Permission Deleted Successfully", 200);
            }

            return Result<RolePermissionResponse>.Failure(
                "Error In Deleting Role Permission", 400);
        }

        public async Task<Result<IEnumerable<RolePermissionResponse>>> GetAllRolePermissions()
        {
            var permissions = await rolePermissionRepository.GetAllPermissionRoles();
            if(permissions is not null)
            {
                return Result<IEnumerable<RolePermissionResponse>>.Success(permissions, "All RolePermissions Fetched Successfully", 200);
            }
            return Result<IEnumerable<RolePermissionResponse>>.Failure("No RolePermissions Fetched", 404);
        }

        public async Task<Result<RolePermissionResponse>> GetRolePermissionById(Guid id)
        {
           var permission=await rolePermissionRepository.GetPermissionRoleById(id);
            if(permission is not null)
            {
                return Result<RolePermissionResponse>.Success(permission, "RolePermission Fetched Successfully",200);
            }
            return Result<RolePermissionResponse>.Failure("Their is an error in fetching please try again later...", 404);
        }

        public async Task<Result<RolePermissionResponse>> UpdateRolePermission(RolePermissionUpdateRequest model)
        {
            var rolePermission = await rolePermissionRepository.GetByIdAsync(model.Id);

            if (rolePermission is null)
            {
                return Result<RolePermissionResponse>.Failure(
                    "Role Permission Not Found", 404);
            }

            var role = await roleRepository.GetByIdAsync(model.RoleId);

            if (role is null)
            {
                return Result<RolePermissionResponse>.Failure(
                    "Role Not Found", 404);
            }

            var permission = await permissionRepository.GetByIdAsync(model.PermissionId);

            if (permission is null)
            {
                return Result<RolePermissionResponse>.Failure(
                    "Permission Not Found", 404);
            }

            var isExists = await rolePermissionRepository.FirstOrDefaultAsync(
                x => x.RoleId == model.RoleId &&
                     x.PermissionId == model.PermissionId &&
                     x.Id != model.Id);

            if (isExists is not null)
            {
                return Result<RolePermissionResponse>.Failure(
                    "Permission Already Assigned To This Role", 400);
            }

            rolePermission.RoleId = model.RoleId;
            rolePermission.PermissionId = model.PermissionId;

            await rolePermissionRepository.UpdateAsync(rolePermission);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = new RolePermissionResponse
                {
                    Id = rolePermission.Id,
                    RoleId = role.Id,
                    RoleName = role.Name,
                    PermissionId = permission.Id,
                    PermissionName = permission.Name
                };

                return Result<RolePermissionResponse>.Success(
                    response, "Role Permission Updated Successfully", 200);
            }

            return Result<RolePermissionResponse>.Failure(
                "Error In Updating Role Permission", 400);
        }
    }
}
