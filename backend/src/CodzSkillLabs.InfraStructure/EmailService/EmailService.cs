using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.Extensions.Options;

namespace CodzSkillLabs.InfraStructure.EmailService
{
    using CodzSkillLabs.Application.Interfaces.IService.IEmailService.Settings;
    using MailKit;
    using MailKit.Net.Smtp;
    using MailKit.Security;
    using Microsoft.Extensions.Options;
    using MimeKit;

    public class EmailService(IOptions<EmailSettings> options) : IEmailService
    {
        private readonly EmailSettings emailSettings = options.Value;

        public async Task SendEmailAsync(EmailRequest model)
        {
            var email = new MimeMessage();

            email.From.Add(new MailboxAddress(
                emailSettings.SenderName,
                emailSettings.SenderEmail));

            email.To.Add(MailboxAddress.Parse(model.To));

            email.Subject = model.Subject;

            email.Body = new BodyBuilder
            {
                HtmlBody = model.Body
            }.ToMessageBody();

            using var smtp = new SmtpClient();

            await smtp.ConnectAsync(
                emailSettings.Host,
                emailSettings.Port,
                SecureSocketOptions.StartTls);

            await smtp.AuthenticateAsync(
                emailSettings.SenderEmail,
                emailSettings.Password);

            await smtp.SendAsync(email);

            await smtp.DisconnectAsync(true);
        }
    }
}
