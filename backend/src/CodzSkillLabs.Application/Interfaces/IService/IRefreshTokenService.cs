using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.RefreshToken;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IRefreshTokenService
    {
        Task<Result<RefreshTokenResponse>> RefreshToken(string token);
    }
}
