using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Common.StaticContent
{
    public class EmailMessages
    {
        public static class WelcomeEmailContent
        {
            public const string Name = "[NAME]";
            public const string Email = "[Email]";
            public const string Subject = "Welcome to CodzSkillLabs";
        }

        public static class ForgotPasswordEmailContent
        {
            public const string Name = "[NAME]";
            public const string Otp = "[OTP]";
            public const string Subject = "CodzSkill Labs - Password Reset OTP";
        }

        public static class PasswordChangedEmailContent
        {
            public const string Name = "[NAME]";
            public const string Subject = "CodzSkill Labs - Password Changed Successfully";
        }
    }
}
