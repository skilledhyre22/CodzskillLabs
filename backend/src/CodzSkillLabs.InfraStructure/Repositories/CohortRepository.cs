
using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class CohortRepository(CodzSkillLabsDbContext context)
        : BaseRepository<Cohort>(context), ICohortRepository
    {
        // Get All Cohorts
        public async Task<IEnumerable<CohortResponse>> GetAllCohorts()
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }

        // Get Cohort By Id
        public async Task<CohortResponse> GetCohortById(Guid id)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.Id == id
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).FirstOrDefaultAsync();

            return result!;
        }

        // Get Cohorts By Course Id
        public async Task<IEnumerable<CohortResponse>> GetCohortsByCourseId(
            Guid courseId, Guid userId)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.CourseId == courseId && c.UserId == userId
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }

        // Get Cohorts By User Id
        public async Task<IEnumerable<CohortResponse>> GetCohortsByUserId(Guid userId)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where c.UserId == userId
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }

        // Get Cohort Trainer
        public async Task<CohortTrainerResponse?> GetCohortTrainer(Guid cohortId)
        {
            var sql = @"
                SELECT
                    C.Id AS CohortId,
                    C.Name AS CohortName,
                    T.Id AS TrainerId,
                    U.FirstName + ' ' + U.LastName AS TrainerName,
                    U.Email AS TrainerEmail,
                    T.PrimarySkill,
                    T.YearsOfExperience,
                    T.Designation,
                    T.Bio,
                    AF.FilePath
                FROM Cohorts C
                LEFT JOIN Trainers T ON C.TrainerId = T.Id
                LEFT JOIN Users U ON T.UserId = U.Id
                OUTER APPLY
                (
                    SELECT TOP 1 FilePath
                    FROM AppFiles
                    WHERE EntityId = T.Id
                    AND AppModule = @AppModule
                    ORDER BY CreatedAt
                ) AF
                WHERE C.Id = @CohortId";

            return await FirstOrDefaultAsync<CohortTrainerResponse>(
                sql,
                new
                {
                    CohortId = cohortId,
                    AppModule = AppModule.Trainer
                });
        }

        // Get Pending Cohorts
        public async Task<IEnumerable<CohortResponse>> GetPendingCohorts()
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.Status == CohortStatus.Pending
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }

        public async Task<IEnumerable<CohortResponse>> GetPublishedCohorts(Guid userId)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.Status == CohortStatus.Published
                   && c.Status == CourseStatus.Approved
                   && c.UserId == userId
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic=ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }

        public async Task<IEnumerable<CohortResponse>> GetPublicCohorts(Guid courseId)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.CourseId == courseId
                && ct.Status == CohortStatus.Published
                && ct.IsPublic == true
                && c.Status == CourseStatus.Approved
                select new CohortResponse
                {
                    Id = ct.Id,
                    CourseId = ct.CourseId,
                    CourseName = c.Title,
                    Name = ct.Name,
                    Overview = ct.Overview,
                    StartDate = ct.StartDate,
                    EndDate = ct.EndDate,
                    DurationWeeks = ct.DurationWeeks,
                    ClassesPerWeek = ct.ClassesPerWeek,
                    Capacity = ct.Capacity,
                    Status = ct.Status,
                    IsPublic = ct.IsPublic,
                    FilePath = context.AppFiles
                        .Where(x => x.EntityId == ct.Id &&
                                    x.AppModule == AppModule.Cohort)
                        .OrderBy(x => x.CreatedAt)
                        .Select(x => x.FilePath)
                        .FirstOrDefault()
                }
            ).ToListAsync();

            return result;
        }
    }
}
