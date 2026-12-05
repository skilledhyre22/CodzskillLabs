using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Auth;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IAuthService
    {
        Task<Result<SignUpResponse>> SignUp(SignUpRequest model);

        Task<Result<LoginResponse>> Login(LoginRequest model);

        Task<Result<ForgotPasswordResponse>> ForgotPassword(ForgotPasswordRequest model);
        Task<Result<ResetPasswordResponse>> ResetPassword(ResetPasswordRequest model);

        Task<Result<UserProfileResponse>> GetMyProfile();

        Task<Result<UserProfileResponse>> UpdateProfile(UserUpdateRequest model);

        Task<Result<IEnumerable<UserListResponse>>> GetAllUsers();

        Task<Result<UserDetailsResponse>> GetUserById(Guid id);

        Task<Result<UserListResponse>> UpdateUser(Guid id,SuperAdminUpdateUserRequest model);

        Task<Result<bool>> DeleteUser(Guid id);

        Task<Result<bool>> RestoreUser(Guid id);

        Task<Result<bool>> ChangeUserStatus(Guid id, UpdateUserStatusRequest model);

        Task<Result<IEnumerable<UserListResponse>>> SearchUser(string? name, string? email);
        Task<Result<IEnumerable<UserListResponse>>> GetUsers(int pageNo,int pageSize);

        Task<Result<IEnumerable<UserListResponse>>> FilterUsers(string? role,bool? isActive,bool? isDeleted);

        Task<Result<bool>> AssignRole(AssignRoleRequest model);

        Task<Result<LoginResponse>> GoogleLoginAsync(GoogleLoginRequest model);

        Task<Result<bool>> MultipleAssignRequest(AssignMultipleRolesRequest model);

        Task<Result<bool>> RemoveRole(RemoveRoleRequest model);
    }
}
