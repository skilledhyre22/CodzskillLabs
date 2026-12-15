using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Courses.Commands.ToggleCoursePublic
{
    public record ToggleCoursePublicCommand(Guid id):IRequest<Result<bool>>
    {
    }
}
