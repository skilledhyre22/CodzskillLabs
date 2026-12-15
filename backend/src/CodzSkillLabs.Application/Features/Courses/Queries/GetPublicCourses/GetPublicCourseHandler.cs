using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Course;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Courses.Queries.GetPublicCourses
{
    public class GetPublicCoursesHandler(
    ICourseRepository courseRepository
) : IRequestHandler<GetPublicCoursesQuery, Result<IEnumerable<CourseResponse>>>
    {
        public async Task<Result<IEnumerable<CourseResponse>>> Handle(
            GetPublicCoursesQuery request,
            CancellationToken cancellationToken)
        {
            var courses = await courseRepository.GetPublicCourses();

            if(courses is null)
            {
                return Result<IEnumerable<CourseResponse>>.Failure("No Public Courses Yet", 404);
            }
            return Result<IEnumerable<CourseResponse>>.Success(
                courses,
                "Public courses fetched successfully",
                200
            );
        }
    }
}
