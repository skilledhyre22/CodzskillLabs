using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.DTOs.Cohort
{
    public class CohortResponse
    {
            public Guid Id { get; set; }

            public Guid CourseId { get; set; }

            public string CourseName { get; set; } = string.Empty;

            public string Name { get; set; } = string.Empty;

            public string? Overview { get; set; }

            public DateTime StartDate { get; set; }

            public DateTime EndDate { get; set; }

            public int DurationWeeks { get; set; }

            public int ClassesPerWeek { get; set; }

            public int Capacity { get; set; }

            public CohortStatus Status { get; set; }

           public bool IsPublic { get; set; }

            public string? FilePath { get; set; }

    }

    public class CohortTrainerResponse
    {
        public Guid CohortId { get; set; }
        public string CohortName { get; set; } = string.Empty;
        public Guid? TrainerId { get; set; }
        public string? TrainerName { get; set; }
        public string? TrainerEmail { get; set; }
        public string? PrimarySkill { get; set; }
        public int? YearsOfExperience { get; set; }
        public string? Designation { get; set; }
        public string? Bio { get; set; }
        public string? FilePath { get; set; }
    }
}

