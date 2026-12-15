using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Features.Syallabus.Commands.DeleteSyallabus
{
    using CodzSkillLabs.Application.Utility;
    using MediatR;

    public record DeleteSyllabusCommand(Guid cohortId)
        : IRequest<Result<bool>>;
}
