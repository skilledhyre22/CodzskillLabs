using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Trainer
{
    public class AssignTrainerResponse
    {
        public Guid CohortId { get; set; }

        public string CohortName { get; set; } = string.Empty;

        public Guid TrainerId { get; set; }

        public string TrainerName { get; set; } = string.Empty;

        public string TrainerEmail { get; set; } = string.Empty;

        public string PrimarySkill { get; set; } = string.Empty;

        public int YearsOfExperience { get; set; }

        public string? Designation { get; set; }

        public string? Bio { get; set; }
    }
}
