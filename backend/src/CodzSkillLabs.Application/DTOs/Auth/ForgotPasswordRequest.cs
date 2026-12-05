using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Auth
{
    public class ForgotPasswordRequest
    {
        public string Email { get; set; } = string.Empty;
    }
    public class ForgotPasswordResponse
    {
        public string Email { get; set; } = string.Empty;
        public DateTime ExpiryTime { get; set; }
    }
}
