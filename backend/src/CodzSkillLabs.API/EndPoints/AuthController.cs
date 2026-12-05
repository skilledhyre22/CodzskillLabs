using CodzSkillLabs.Application.DTOs.Auth;
using CodzSkillLabs.Application.DTOs.RefreshToken;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController(IAuthService authService,IRefreshTokenService refreshTokenService) : ControllerBase
    {
        [EnableRateLimiting("RegisterPolicy")]
        [HttpPost("sign-up")]
        public async Task<Result<SignUpResponse>> SignUp(SignUpRequest model)
        {
            return await authService.SignUp(model);
        }


        [EnableRateLimiting("LoginPolicy")]
        [HttpPost("login")]
        public async Task<Result<LoginResponse>> Login(LoginRequest model)
        {
            var result = await authService.Login(model);

            if (result.IsSuccess && result.Data is not null)
            {
                Response.Cookies.Append("refreshToken",
                    result.Data.RefreshToken,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = true,
                        SameSite = SameSiteMode.None,
                        Expires = result.Data.RefreshTokenExpiry,
                        Path = "/"
                    });
            }

            return result;
        }


        [HttpPost("refresh-token")]
        public async Task<Result<RefreshTokenResponse>> RefreshToken()
        {
            var token = Request.Cookies["refreshToken"];

            if (string.IsNullOrEmpty(token))
            {
                return Result<RefreshTokenResponse>.Failure(
                    "Refresh token not found", 401);
            }

            var result = await refreshTokenService.RefreshToken(token);

            if (result.IsSuccess && result.Data is not null)
            {
                Response.Cookies.Append("refreshToken",
                    result.Data.Token,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = true,
                        SameSite = SameSiteMode.None,
                        Expires = result.Data.Expiry,
                        Path = "/"
                    });
            }

            return result;
        }

        [HttpPost("google-login")]
        public async Task<Result<LoginResponse>> GoogleLoginAsync(GoogleLoginRequest model)
        {
            return await authService.GoogleLoginAsync(model);
        }


        [Authorize]
        [HttpGet("my-profile")]
        public async Task<Result<UserProfileResponse>> GetMyProfile()
        {
            return await authService.GetMyProfile();
        }

        [Authorize]
        [HttpPut("update-profile")]
        public async Task<Result<UserProfileResponse>> UpdateProfile(UserUpdateRequest model)
        {
            return await authService.UpdateProfile(model);
        }

        [Authorize]
        [HttpPost("assign-multiple-roles")]
        public async Task<Result<bool>> MultipleAssignRequest(AssignMultipleRolesRequest model)
        {
            return await authService.MultipleAssignRequest(model);
        }

        [Authorize]
        [HttpDelete("remove-role")]
        public async Task<Result<bool>> RemoveRole(RemoveRoleRequest model)
        {
            return await authService.RemoveRole(model);
        }

        [HttpPost("forgot-password")]
        public async Task<Result<ForgotPasswordResponse>> ForgotPassword(ForgotPasswordRequest model)
        {
            return await authService.ForgotPassword(model);
        }

        [HttpPost("reset-password")]
        public async Task<Result<ResetPasswordResponse>> ResetPassword(ResetPasswordRequest model)
        {
            return await authService.ResetPassword(model);
        }
    }
}
