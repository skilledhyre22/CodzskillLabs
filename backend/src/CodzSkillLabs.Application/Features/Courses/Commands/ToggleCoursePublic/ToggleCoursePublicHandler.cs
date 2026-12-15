using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Enums;
using MediatR;

namespace CodzSkillLabs.Application.Features.Courses.Commands.ToggleCoursePublic
{
    public class ToggleCoursePublicHandler(ICourseRepository courseRepository,IUnitOfWork unitOfWork) : IRequestHandler<ToggleCoursePublicCommand, Result<bool>>
    {
        public async Task<Result<bool>> Handle(
       ToggleCoursePublicCommand request,
       CancellationToken cancellationToken)
        {
            var course = await courseRepository.GetByIdAsync(request.id);

            if (course is null)
                return Result<bool>.Failure("Course not found", 404);

            if (course.Status != CourseStatus.Approved)
                return Result<bool>.Failure("Only approved courses can be made public", 400);

            course.IsPublic = !course.IsPublic;

            await courseRepository.UpdateAsync(course);

            await unitOfWork.SaveChangesAsync();

            return Result<bool>.Success(
                course.IsPublic,
                course.IsPublic ? "Course made public successfully" : "Course removed from public successfully",
                200
            );
        }
    }
}
