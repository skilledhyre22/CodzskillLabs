using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Services
{
    public class UserPermissionService(IUserPermissionRepository userPermissionRepository, IMapper mapper, IUnitOfWork unitOfWork, IAuthRepository authRepository, IPermissionRepository permissionRepository) : IUserPermissionService
    {
        public async Task<Result<UserPermissionResponse>> CreateUserPermission(UserPermissionRequest model)
        {
            var user = await authRepository.GetByIdAsync(model.UserId);

            if (user is null)
            {
                return Result<UserPermissionResponse>.Failure("User Not Found", 404);
            }

            var permission = await permissionRepository.GetByIdAsync(model.PermissionId);

            if (permission is null)
            {
                return Result<UserPermissionResponse>.Failure("Permission Not Found", 404);
            }

            var isExists = await userPermissionRepository.FirstOrDefaultAsync(
                x => x.UserId == model.UserId &&
                     x.PermissionId == model.PermissionId);

            if (isExists is not null)
            {
                return Result<UserPermissionResponse>.Failure(
                    "User Permission Already Exists", 400);
            }

            var userPermission = mapper.Map<UserPermission>(model);

            await userPermissionRepository.AddAsync(userPermission);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = mapper.Map<UserPermissionResponse>(userPermission);
                response.UserName = $"{user.FirstName} {user.LastName}";
                response.PermissionName = permission.Name;

                return Result<UserPermissionResponse>.Success(response, "User Permission Created Successfully", 201);
            }

            return Result<UserPermissionResponse>.Failure("Error In Creating User Permission", 400);
        }

        public async Task<Result<UserPermissionResponse>> DeleteUserPermission(Guid id)
        {
            var userPermission = await userPermissionRepository.GetUserPermissionById(id);

            if (userPermission is null)
            {
                return Result<UserPermissionResponse>.Failure(
                    "User Permission Not Found", 404);
            }

            var response = mapper.Map<UserPermissionResponse>(userPermission);

            await userPermissionRepository.DeleteByIdAsync(id);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<UserPermissionResponse>.Success(
                    response, "User Permission Deleted Successfully", 200);
            }

            return Result<UserPermissionResponse>.Failure(
                "Error In Deleting User Permission", 400);
        }

        public async Task<Result<IEnumerable<UserPermissionResponse>>> GetAllUserPermissions()
        {
            var userPermissions = await userPermissionRepository.GetAllUserPermissions();
            if (userPermissions is not null)
            {
                return Result<IEnumerable<UserPermissionResponse>>.Success(userPermissions, "All UserPermissions Fetched Successfully", 200);
            }
            return Result<IEnumerable<UserPermissionResponse>>.Failure("Their is an error please try again later...", 400);
        }

        public async Task<Result<UserPermissionResponse>> GetUserPermissionById(Guid id)
        {
            var permission = await userPermissionRepository.GetUserPermissionById(id);
            if (permission is not null)
            {
                return Result<UserPermissionResponse>.Success(permission, "All Permission Fetched", 200);
            }
            return Result<UserPermissionResponse>.Failure("Their is an error please try again later...", 404);
        }

        public async Task<Result<UserPermissionResponse>> UpdateUserPermission(UserPermissionUpdateRequest model)
        {
            var userPermission = await userPermissionRepository.GetByIdAsync(model.Id);

            if (userPermission is null)
            {
                return Result<UserPermissionResponse>.Failure("User Permission Not Found", 404);
            }

            userPermission.IsGranted = model.IsGranted;

            await userPermissionRepository.UpdateAsync(userPermission);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                var response = await userPermissionRepository.GetUserPermissionById(model.Id);

                return Result<UserPermissionResponse>.Success(response!, "User Permission Updated Successfully", 200);
            }

            return Result<UserPermissionResponse>.Failure("Error In Updating User Permission", 400);
        }
    }

}