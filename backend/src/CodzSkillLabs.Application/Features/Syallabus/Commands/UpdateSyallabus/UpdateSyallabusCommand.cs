using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.UpdateSyallabus
{
    using CodzSkillLabs.Application.DTOs.Syallabus;
    using CodzSkillLabs.Application.DTOs.Syllabus;
    using CodzSkillLabs.Application.Utility;
    using MediatR;

    public record UpdateSyllabusCommand(
        Guid cohortId,
        SyllabusRequest model
    ) : IRequest<Result<SyllabusResponse>>;
}
