using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;
using CodzSkillLabs.Domain.Common;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Domain.Entitites
{
    public class CohortEnrollment : BaseEntity
    {
        public Guid CandidateId { get; set; }

        [ForeignKey(nameof(CandidateId))]
        public Candidate Candidate { get; set; } = null!;

        public Guid CohortId { get; set; }

        [ForeignKey(nameof(CohortId))]
        public Cohort Cohort { get; set; } = null!;

        public DateTime EnrollmentDate { get; set; } = DateTime.UtcNow;

        public EnrollmentStatus Status { get; set; } = EnrollmentStatus.Enrolled;

        public DateTime? CancelledAt { get; set; }

        public string? CancellationReason { get; set; }
    }
}
