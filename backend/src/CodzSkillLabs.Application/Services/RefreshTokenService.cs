using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.RefreshToken;
using CodzSkillLabs.Application.Interfaces.IJWTProvider;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Services
{
    public class RefreshTokenService(IRefreshTokenRepository refreshTokenRepository,IAuthRepository authRepository,IRoleRepository roleRepository,IUnitOfWork unitOfWork,IMapper mapper,IJWTProvider jWTProvider) : IRefreshTokenService
    {
        public async Task<Result<RefreshTokenResponse>> RefreshToken(string token)
        {
            
            var existingToken = await refreshTokenRepository.GetByToken(token);

            if (existingToken is null)
            {
                return Result<RefreshTokenResponse>.Failure(
                    "Invalid refresh token", 401);
            }

           
            if (existingToken.Expiry <= DateTime.UtcNow)
            {
                return Result<RefreshTokenResponse>.Failure(
                    "Refresh token expired", 401);
            }

           
            var user = await authRepository.GetUserById(existingToken.UserId);

            if (user is null || !user.IsActive || user.IsDeleted)
            {
                return Result<RefreshTokenResponse>.Failure(
                    "User account is not active", 403);
            }

           
            var roles = await authRepository.GetRoles(user.Id);

            var accessToken = jWTProvider.GenerateAuthToken(user, roles);

           
            var newRefreshToken = new RefreshToken
            {
                UserId = user.Id,
                Token = jWTProvider.GenerateRefreshToken(),
                Expiry = DateTime.UtcNow.AddDays(7)
            };

      
            await refreshTokenRepository.DeleteByIdAsync(existingToken.Id);

           
            await refreshTokenRepository.AddAsync(newRefreshToken);

           
          var returnValue =  await unitOfWork.SaveChangesAsync();

           if(returnValue > 0)
            {
                var response = new RefreshTokenResponse
                {
                    UserId=user.Id,
                    AccessToken = accessToken,
                    Token = newRefreshToken.Token,
                    Expiry = newRefreshToken.Expiry
                };

                return Result<RefreshTokenResponse>.Success(
                    response, "Token refreshed successfully", 200);
            }
            return Result<RefreshTokenResponse>.Failure("Failed to Create Refresh Token", 400);
           
        }
    }
}
