using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.RemoveTrainerFromCohort
{
    public record RemoveTrainerFromCohortCommand(Guid cohortId):IRequest<Result<AssignTrainerResponse>>
    {
    }
}
