using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Primitives;

namespace CodzSkillLabs.Application.DTOs.Auth
{
    public class LoginResponse
    {
        public Guid UserId {  get; set; }

        public string Email { get; set; } = string.Empty;

        public string Token { get; set; } = string.Empty;

        public List<string> Roles { get; set; } = new();

        [JsonIgnore]
        public string RefreshToken { get; set; } = string.Empty;

        [JsonIgnore]
        public DateTime RefreshTokenExpiry { get; set; }
    }
}
