using System;
using System.Collections.Generic;
using System.Drawing;
using System.Text;
using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;
using CodzSkillLabs.InfraStructure.Data;
using CodzSkillLabs.InfraStructure.Identity;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class CohortRepository(CodzSkillLabsDbContext context) : BaseRepository<Cohort>(context), ICohortRepository
    {
        public async Task<IEnumerable<CohortResponse>> GetAllCohorts()
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                select new CohortResponse()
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
                    Status = ct.Status
                }
            ).ToListAsync();

            return result;
        }

        public async Task<CohortResponse> GetCohortById(Guid id)
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.Id == id

                select new CohortResponse()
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
                    Status = ct.Status
                }
            ).FirstOrDefaultAsync();

            return result!;
        }

        public async Task<IEnumerable<CohortResponse>> GetCohortsByCourseId(Guid courseId, Guid userId)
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
                    Status = ct.Status
                }
            ).ToListAsync();

            return result;
        }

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
                    Status = ct.Status
                }
            ).ToListAsync();

            return result;
        }

        public async Task<CohortTrainerResponse?> GetCohortTrainer(Guid cohortId)
        {
            var result = $@"SELECT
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
LEFT JOIN AppFiles AF
    ON AF.EntityId = T.Id
    AND AF.AppModule = @AppModule
WHERE C.Id = @CohortId";
            return await FirstOrDefaultAsync<CohortTrainerResponse>(result, new { cohortId });

        }

        public async Task<IEnumerable<CohortResponse>> GetPendingCohorts()
        {
            var result = await (
                from ct in context.Cohorts
                join c in context.Courses
                on ct.CourseId equals c.Id
                where ct.Status == CohortStatus.Draft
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
                    Status = ct.Status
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
                select new CohortResponse()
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
                    Status = ct.Status
                }
            ).ToListAsync();

            return result;
        }
    }
}
