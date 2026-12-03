using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.Permission;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using static Google.Apis.Requests.BatchRequest;

namespace CodzSkillLabs.Application.Services
{
    public class PermissionService(IPermissionRepository permissionRepository,IMapper mapper,IUnitOfWork unitOfWork,IUserPermissionRepository userPermissionRepository,IRolePermissionRepository rolePermissionRepository) : IPermissionService
    {
        public async Task<Result<PermissionResponse>> CreatePermission(PermissionRequest model)
        {
            if (string.IsNullOrWhiteSpace(model.Name))
            {
                return Result<PermissionResponse>.Failure(
                    "Permission Name is Required", 400);
            }

            model.Name = model.Name.Trim();

            var isExists = await permissionRepository
                .FirstOrDefaultAsync(x => x.Name.ToLower() == model.Name.ToLower());

            if (isExists is not null)
            {
                return Result<PermissionResponse>.Failure(
                    "Permission Already Created", 400);
            }

            var permission = mapper.Map<Permission>(model);

            await permissionRepository.AddAsync(permission);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = mapper.Map<PermissionResponse>(permission);

                return Result<PermissionResponse>.Success(
                    response, "Permission Created Successfully", 201);
            }

            return Result<PermissionResponse>.Failure(
                "There is an error in creating permission. Try again later.", 400);
        }

        public async Task<Result<PermissionResponse>> DeletePermission(Guid id)
        {
            var permission = await permissionRepository.GetByIdAsync(id);

            if (permission is null)
            {
                return Result<PermissionResponse>.Failure(
                    "No Permission Found", 404);
            }

            var isAssignedToRole =
                await rolePermissionRepository.FirstOrDefaultAsync(
                    x => x.PermissionId == id);

            if (isAssignedToRole is not null)
            {
                return Result<PermissionResponse>.Failure(
                    "Cannot delete Permission. It is assigned to a Role.", 400);
            }

            var isAssignedToUser =
                await userPermissionRepository.FirstOrDefaultAsync(
                    x => x.PermissionId == id);

            if (isAssignedToUser is not null)
            {
                return Result<PermissionResponse>.Failure(
                    "Cannot delete Permission. It is assigned to a User.", 400);
            }

            await permissionRepository.DeleteByIdAsync(id);

            var result = await unitOfWork.SaveChangesAsync();

            if (result > 0)
            {
                var response = mapper.Map<PermissionResponse>(permission);

                return Result<PermissionResponse>.Success(
                    response, "Permission Deleted Successfully", 200);
            }

            return Result<PermissionResponse>.Failure(
                "Error in deleting Permission", 400);
        }
        public async Task<Result<IEnumerable<PermissionResponse>>> GetAllPermissions()
        {
            var permissions = await permissionRepository.GetAllAsync();
            if(permissions is not null)
            {
                var response = mapper.Map<IEnumerable<PermissionResponse>>(permissions);
                return Result<IEnumerable<PermissionResponse>>.Success(response, "All Permissions Fetched Successfully",200);
            }
            return Result<IEnumerable<PermissionResponse>>.Failure("Error in Fetching All Permissions",500);
        }

        public async Task<Result<PermissionResponse>> GetPermissionById(Guid id)
        {
            var permission = await permissionRepository.GetByIdAsync(id);
            if(permission is not null)
            {
                var response = mapper.Map<PermissionResponse>(permission);
                return Result<PermissionResponse>.Success(response, "Permission Fetched Successfully", 200);
            }
            return Result<PermissionResponse>.Failure("Their is a problem in fetching try again later",400);
        }

        public async Task<Result<PermissionResponse>> UpdatePermission(PermissionUpdateRequest model)
        {
            var permission = await permissionRepository.GetByIdAsync(model.Id);
            if (permission is null)
            {
                return Result<PermissionResponse>.Failure(
                    "No Permission Found",
                    404);
            }
            mapper.Map(model, permission);
            await permissionRepository.UpdateAsync(permission);
            var returnValue = await unitOfWork.SaveChangesAsync();
            if(returnValue > 0)
            {
                var response = mapper.Map<PermissionResponse>(permission);
                return Result<PermissionResponse>.Success(response, "Permission Updated Successfully", 201);
            }
            return Result<PermissionResponse>.Failure("Permission Cannot be Updated this time try again later...", 400);
        }
    }
}
