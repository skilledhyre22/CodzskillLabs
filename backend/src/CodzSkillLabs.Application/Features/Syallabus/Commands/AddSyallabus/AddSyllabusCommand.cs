using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.AddSyallabus
{
    public record AddSyllabusCommand(
     Guid cohortId,
     SyllabusRequest model
 ) : IRequest<Result<SyllabusResponse>>;
}
