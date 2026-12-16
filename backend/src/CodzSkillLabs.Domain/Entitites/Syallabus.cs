using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Domain.Entitites
{
    using System.ComponentModel.DataAnnotations.Schema;
    using global::CodzSkillLabs.Domain.Common;

    namespace CodzSkillLabs.Domain.Entitites
    {
        public class Syllabus : BaseEntity
        {
            public Guid CohortId { get; set; }

            [ForeignKey(nameof(CohortId))]
            public Cohort Cohort { get; set; } = null!;

            public string CourseOverview { get; set; } = string.Empty;

            public int DurationWeeks { get; set; }

            public int LearningHours { get; set; }

            public string TargetAudience { get; set; } = string.Empty;

            public string Prerequisites { get; set; } = string.Empty;

            public string Modules { get; set; } = "[]";

            public string WeeklyStructure { get; set; } = string.Empty;

            public string CapstoneProjects { get; set; } = string.Empty;

            public string CareerSupport { get; set; } = string.Empty;

            public string DeliveryModel { get; set; } = string.Empty;

            public string ContactEmail { get; set; } = string.Empty;

            public string ContactNumber { get; set; } = string.Empty;

            public string Website { get; set; } = string.Empty;
        }
    }
}
