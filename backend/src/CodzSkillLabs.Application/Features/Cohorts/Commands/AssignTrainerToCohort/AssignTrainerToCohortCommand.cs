using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Cohorts.Commands.AssignTrainerToCohort
{
    public record AssignTrainerToCohortCommand(Guid cohortId,Guid trainerId):IRequest<Result<AssignTrainerResponse>>
    {

    }
}
