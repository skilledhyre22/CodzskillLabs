using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.ToggleCohortVisibility
{
    public record ToggleCohortVisibilityCommand(Guid cohortId):IRequest<Result<bool>>

    {
    }
}
