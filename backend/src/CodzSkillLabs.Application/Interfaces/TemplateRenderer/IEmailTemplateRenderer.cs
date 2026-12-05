using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Interfaces.TemplateRenderer
{
    public interface IEmailTemplateRenderer
    {
        Task<string> GetEmailTemplateAsync(string templateName);
    }
}
