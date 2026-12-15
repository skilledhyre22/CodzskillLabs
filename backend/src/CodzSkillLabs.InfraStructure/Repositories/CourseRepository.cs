using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;
using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Application.DTOs.Course;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;
using CodzSkillLabs.InfraStructure.Data;
using Dapper;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class CourseRepository(CodzSkillLabsDbContext context) : BaseRepository<Course>(context), ICourseRepository
    {
        public async Task<IEnumerable<Course>> SearchMyCourse(string name,Guid userId)
        {
            return await context.Courses
                .Include(x => x.User)
                .Where(x => x.UserId == userId &&
                            x.Status == CourseStatus.Approved &&
                            x.Title.Contains(name))
                .ToListAsync();
        }


        public async Task<IEnumerable<CourseResponse>> GetAllCourses()
        {
            var sql = @"
        WITH CourseImages AS
        (
            SELECT *,
                ROW_NUMBER() OVER
                (
                    PARTITION BY EntityId
                    ORDER BY CreatedAt, Id
                ) AS RowNum
            FROM AppFiles
            WHERE AppModule = 4
        )
        SELECT
            C.Id,
            C.Title,
            C.Description,
            C.BadgeLabel,
            C.Price,
            C.UserId,
            U.FirstName + ' ' + U.LastName AS CourseCreatedBy,
            C.Category,
            C.Status,
            C.IsPublic,

            F.Id,
            F.EntityId,
            F.FileId,
            F.FileName,
            F.FilePath,
            F.FileType,
            F.AppModule

        FROM Courses C
        INNER JOIN Users U ON C.UserId = U.Id
        LEFT JOIN CourseImages F
            ON C.Id = F.EntityId AND F.RowNum = 1;
    ";

            using var connection = context.Database.GetDbConnection();



            var courses = new Dictionary<Guid, CourseResponse>();

            await connection.QueryAsync<CourseResponse, AppFileResponse, CourseResponse>(
                sql,
                (course, image) =>
                {
                    if (!courses.TryGetValue(course.Id, out var existingCourse))
                    {
                        existingCourse = course;
                        courses.Add(course.Id, existingCourse);
                    }

                    if (image != null && image.Id != Guid.Empty)
                        existingCourse.Images.Add(image);

                    return existingCourse;
                },
                splitOn: "Id"
            );

            return courses.Values.ToList();
        }

        public async Task<IEnumerable<CourseResponse>> GetPublishedCourses(Guid userId)
        {
            var sql = @"
    SELECT
        C.Id,
        C.Title,
        C.Description,
        C.BadgeLabel,
        C.Price,
        C.UserId,
        U.FirstName + ' ' + U.LastName AS CourseCreatedBy,
        C.Category,
        C.Status,
        C.IsPublic,

        F.Id,
        F.EntityId,
        F.FileId,
        F.FileName,
        F.FilePath,
        F.FileType,
        F.AppModule

    FROM Courses C
    INNER JOIN Users U ON C.UserId = U.Id

    OUTER APPLY
    (
        SELECT TOP 1 *
        FROM AppFiles
        WHERE EntityId = C.Id
        AND AppModule = 4
        ORDER BY CreatedAt, Id
    ) F

    WHERE C.UserId = @UserId
    AND C.Status = @Status;
    ";

            using var connection = context.Database.GetDbConnection();

            var courses = new Dictionary<Guid, CourseResponse>();
            

            await connection.QueryAsync<CourseResponse, AppFileResponse, CourseResponse>(
                sql,
                (course, image) =>
                {
                    if (!courses.TryGetValue(course.Id, out var existingCourse))
                    {
                        existingCourse = course;
                        existingCourse.Images = new List<AppFileResponse>();
                        courses.Add(course.Id, existingCourse);
                    }

                    if (image != null && image.Id != Guid.Empty)
                        existingCourse.Images.Add(image);

                    return existingCourse;
                },
                new
                {
                    UserId = userId,
                    Status = (byte)CourseStatus.Approved
                },
                splitOn: "Id"
            );

            return courses.Values.ToList();
        }

        public async Task<IEnumerable<Course>> FilterMyCourse(
     decimal price,
     Guid userId)
        {
            return await context.Courses
                .Include(x => x.User)
                .Where(x => x.UserId == userId &&
                            x.Price <= price &&
                            x.Status == CourseStatus.Approved)
                .OrderBy(x => x.Price)
                .ToListAsync();
        }

        public async Task<IEnumerable<Course>> GetAllCourses(
    string? search,
    string? sortByPrice)
        {
            var query = context.Courses
                .Include(x => x.User)
                .Where(x => string.IsNullOrWhiteSpace(search) ||
                            x.Title.Contains(search));

            query = sortByPrice?.ToLower() switch
            {
                "low" => query.OrderBy(x => x.Price),
                "high" => query.OrderByDescending(x => x.Price),
                _ => query
            };

            return await query.ToListAsync();
        }

        public async Task<CourseResponse> GetCourseById(Guid courseId)
        {
            var sql = @"
        SELECT
            C.Id,
            C.Title,
            C.Description,
            C.BadgeLabel,
            C.Price,
            C.UserId,
            C.isPublic,
            U.FirstName + ' ' + U.LastName AS CourseCreatedBy,
            C.Category,
            C.Status,
            F.Id,
            F.EntityId,
            F.FileId,
            F.FileName,
            F.FilePath,
            F.FileType,
            F.AppModule

        FROM Courses C
        INNER JOIN Users U ON C.UserId = U.Id
        LEFT JOIN AppFiles F
            ON C.Id = F.EntityId
            AND F.AppModule = 4

        WHERE C.Id = @CourseId
        ORDER BY F.CreatedAt, F.Id;
    ";

            var connection = context.Database.GetDbConnection();
            CourseResponse? result = null;

            await connection.QueryAsync<CourseResponse, AppFileResponse, CourseResponse>(
                sql,
                (course, image) =>
                {
                    result ??= course;

                    if (image != null && image.Id != Guid.Empty)
                        result.Images.Add(image);

                    return result;
                },
                new { CourseId = courseId },
                splitOn: "Id"
            );

            return result;
        }

        public async Task<IEnumerable<CourseResponse>> GetPublicCourses()
        {
            var sql = @"
    SELECT
        C.Id,
        C.Title,
        C.Description,
        C.BadgeLabel,
        C.Price,
        C.UserId,
        U.FirstName + ' ' + U.LastName AS CourseCreatedBy,
        C.Category,
        C.Status,
        C.IsPublic,

        F.Id,
        F.EntityId,
        F.FileId,
        F.FileName,
        F.FilePath,
        F.FileType,
        F.AppModule

    FROM Courses C
    INNER JOIN Users U ON C.UserId = U.Id

    OUTER APPLY
    (
        SELECT TOP 1 *
        FROM AppFiles
        WHERE EntityId = C.Id
        AND AppModule = 4
        ORDER BY CreatedAt, Id
    ) F

    WHERE C.Status = @Status
    AND C.IsPublic = 1;
    ";

            using var connection = context.Database.GetDbConnection();

            var courses = new Dictionary<Guid, CourseResponse>();

            await connection.QueryAsync<CourseResponse, AppFileResponse, CourseResponse>(
                sql,
                (course, image) =>
                {
                    if (!courses.TryGetValue(course.Id, out var existingCourse))
                    {
                        existingCourse = course;
                        existingCourse.Images = new List<AppFileResponse>();
                        courses.Add(course.Id, existingCourse);
                    }

                    if (image != null && image.Id != Guid.Empty)
                        existingCourse.Images.Add(image);

                    return existingCourse;
                },
                new
                {
                    Status = (byte)CourseStatus.Approved
                },
                splitOn: "Id"
            );

            return courses.Values.ToList();
        }
    }
}
