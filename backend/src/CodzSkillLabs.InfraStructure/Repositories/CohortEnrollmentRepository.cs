using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class CohortEnrollmentRepository(CodzSkillLabsDbContext context) : BaseRepository<CohortEnrollment>(context), ICohortEnrollmentRepository
    {
        public async Task<IEnumerable<AllCohortEnrollmentResponse>> GetAllEnrollmentsAsync()
        {
            var query =
                from enrollment in context.CohortEnrollments
                join candidate in context.Candidates
                    on enrollment.CandidateId equals candidate.Id
                join user in context.Users
                    on candidate.UserId equals user.Id
                join cohort in context.Cohorts
                    on enrollment.CohortId equals cohort.Id
                join course in context.Courses
                    on cohort.CourseId equals course.Id

                orderby enrollment.EnrollmentDate descending

                select new AllCohortEnrollmentResponse
                {
                    Id = enrollment.Id,
                    CandidateId = candidate.Id,
                    CandidateName = user.FirstName + " " + user.LastName,
                    CandidateEmail = user.Email,
                    CourseName = course.Title,
                    CohortId = cohort.Id,
                    CohortName = cohort.Name,
                    EnrollmentDate = enrollment.EnrollmentDate,
                    Status = enrollment.Status
                };

            return await query.ToListAsync();
        }

        public async Task<AdminCohortEnrollmentDetailsResponse?>
     GetEnrollmentDetailsByIdAsync(Guid enrollmentId)
        {
            var query =
                from enrollment in context.CohortEnrollments

                join candidate in context.Candidates
                    on enrollment.CandidateId equals candidate.Id

                join candidateUser in context.Users
                    on candidate.UserId equals candidateUser.Id

                join cohort in context.Cohorts
                    on enrollment.CohortId equals cohort.Id

                join course in context.Courses
                    on cohort.CourseId equals course.Id

                join trainer in context.Trainers
                    on cohort.TrainerId equals trainer.Id into trainers

                from trainer in trainers.DefaultIfEmpty()

                join trainerUser in context.Users
                    on trainer.UserId equals trainerUser.Id into trainerUsers

                from trainerUser in trainerUsers.DefaultIfEmpty()

                join candidateFile in context.AppFiles
                    on candidate.Id equals candidateFile.EntityId into candidateFiles

                from candidateFile in candidateFiles.DefaultIfEmpty()

                join trainerFile in context.AppFiles
                    on trainer.Id equals trainerFile.EntityId into trainerFiles

                from trainerFile in trainerFiles.DefaultIfEmpty()

                join cohortFile in context.AppFiles
                    on cohort.Id equals cohortFile.EntityId into cohortFiles

                from cohortFile in cohortFiles.DefaultIfEmpty()

                where enrollment.Id == enrollmentId

                select new AdminCohortEnrollmentDetailsResponse
                {
                    Id = enrollment.Id,
                    EnrollmentDate = enrollment.EnrollmentDate,
                    Status = enrollment.Status,
                    CancelledAt = enrollment.CancelledAt,
                    CancellationReason = enrollment.CancellationReason,

                    CandidateId = candidate.Id,
                    CandidateName = candidateUser.FirstName + " " + candidateUser.LastName,
                    CandidateEmail = candidateUser.Email,
                    CandidateProfileImage = candidateFile != null
                        ? candidateFile.FilePath
                        : null,

                    CourseId = course.Id,
                    CourseName = course.Title,

                    CohortId = cohort.Id,
                    CohortName = cohort.Name,
                    Overview = cohort.Overview,
                    StartDate = cohort.StartDate,
                    EndDate = cohort.EndDate,
                    DurationWeeks = cohort.DurationWeeks,
                    ClassesPerWeek = cohort.ClassesPerWeek,
                    Capacity = cohort.Capacity,

                    TrainerId = trainer != null ? trainer.Id : null,
                    TrainerName = trainerUser != null
                        ? trainerUser.FirstName + " " + trainerUser.LastName
                        : null,
                    TrainerEmail = trainerUser != null
                        ? trainerUser.Email
                        : null,
                    TrainerProfileImage = trainerFile != null
                        ? trainerFile.FilePath
                        : null,

                    FilePath = cohortFile != null
                        ? cohortFile.FilePath
                        : null
                };

            return await query.FirstOrDefaultAsync();
        }

        public async Task<IEnumerable<MyCohortEnrollmentResponse>> GetMyEnrollmentsAsync(Guid candidateId)
        {
            var query =
                from enrollment in context.CohortEnrollments

                join cohort in context.Cohorts
                    on enrollment.CohortId equals cohort.Id

                join course in context.Courses
                    on cohort.CourseId equals course.Id

                join appFile in context.AppFiles
                    on cohort.Id equals appFile.EntityId into appFiles

                from file in appFiles.DefaultIfEmpty()

                where enrollment.CandidateId == candidateId

                select new MyCohortEnrollmentResponse
                {
                    Id = enrollment.Id,
                    CohortId = cohort.Id,
                    CohortName = cohort.Name,
                    CourseName = course.Title,
                    StartDate = cohort.StartDate,
                    EndDate = cohort.EndDate,
                    EnrollmentDate = enrollment.EnrollmentDate,
                    Status = enrollment.Status,
                    CancelledAt = enrollment.CancelledAt,
                    CancellationReason = enrollment.CancellationReason,
                    FilePath = file != null ? file.FilePath : null
                };

            return await query.ToListAsync();
        }
    }
}
