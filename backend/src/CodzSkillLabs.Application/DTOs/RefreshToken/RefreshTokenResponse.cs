using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.RefreshToken
{
    public class RefreshTokenResponse
    {
        public Guid UserId { get; set; }

        public string Token { get; set; } = string.Empty;
        public string AccessToken { get; set; } = string.Empty;
        
        public DateTime Expiry { get; set; }

    }
}
