using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.DTOs.CohortEnrollment
{
    public class CohortEnrollmentRequest
    {
        public Guid CohortId { get; set; }
    }

    public class CohortEnrollmentCancelRequest
    {
        public Guid EnrollmentId { get; set; }
        public string? CancellationReason { get; set; }
    }

    public class CohortEnrollmentResponse
    {
        public Guid Id { get; set; }
        public Guid CandidateId { get; set; }
        public Guid CohortId { get; set; }
        public DateTime EnrollmentDate { get; set; }
        public EnrollmentStatus Status { get; set; }
        public DateTime? CancelledAt { get; set; }
        public string? CancellationReason { get; set; }
    }

    public class MyCohortEnrollmentResponse
    {
        public Guid Id { get; set; }
        public Guid CohortId { get; set; }
        public string CohortName { get; set; } = string.Empty;
        public string CourseName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public DateTime EnrollmentDate { get; set; }
        public EnrollmentStatus Status { get; set; }
        public DateTime? CancelledAt { get; set; }
        public string? CancellationReason { get; set; }
        public string? FilePath { get; set; }
    }

    public class AllCohortEnrollmentResponse
    {
        public Guid Id { get; set; }

        // Candidate Information
        public Guid CandidateId { get; set; }
        public string CandidateName { get; set; } = string.Empty;
        public string CandidateEmail { get; set; } = string.Empty;

        // Course Information
        public string CourseName { get; set; } = string.Empty;

        // Cohort Information
        public Guid CohortId { get; set; }
        public string CohortName { get; set; } = string.Empty;

        // Enrollment Information
        public DateTime EnrollmentDate { get; set; }
        public EnrollmentStatus Status { get; set; }
    }

    public class AdminCohortEnrollmentDetailsResponse
    {
        // Enrollment Information
        public Guid Id { get; set; }
        public DateTime EnrollmentDate { get; set; }
        public EnrollmentStatus Status { get; set; }
        public DateTime? CancelledAt { get; set; }
        public string? CancellationReason { get; set; }

        // Candidate Information
        public Guid CandidateId { get; set; }
        public string CandidateName { get; set; } = string.Empty;
        public string CandidateEmail { get; set; } = string.Empty;
        public string? CandidateProfileImage { get; set; }

        // Course Information
        public Guid CourseId { get; set; }
        public string CourseName { get; set; } = string.Empty;

        // Cohort Information
        public Guid CohortId { get; set; }
        public string CohortName { get; set; } = string.Empty;
        public string? Overview { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int DurationWeeks { get; set; }
        public int ClassesPerWeek { get; set; }
        public int Capacity { get; set; }

        // Trainer Information
        public Guid? TrainerId { get; set; }
        public string? TrainerName { get; set; }
        public string? TrainerEmail { get; set; }
        public string? TrainerProfileImage { get; set; }

        // Cohort File
        public string? FilePath { get; set; }
    }
}
