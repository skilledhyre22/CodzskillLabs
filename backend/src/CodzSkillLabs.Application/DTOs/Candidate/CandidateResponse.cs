using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Candidate
{
    public class CandidateResponse
    {
        public Guid Id { get; set; }

        public Guid UserId { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;


        public DateTimeOffset CreatedAt { get; set; }

        public string? FilePath { get; set; }
    }
}
