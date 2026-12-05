using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Interfaces.IService.Settings
{
    public interface IEmailService
    {
        Task SendEmailAsync(EmailRequest model);
    }
}
