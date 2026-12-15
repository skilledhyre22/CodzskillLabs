using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Interfaces.IService.IEmailService.Settings
{
    public interface IEmailService
    {
        Task SendEmailAsync(EmailRequest model);
    }
}
