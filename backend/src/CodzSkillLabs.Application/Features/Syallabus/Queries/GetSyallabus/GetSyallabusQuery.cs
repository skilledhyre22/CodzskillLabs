using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.Syallabus.Queries.GetSyallabus
{
    public record GetSyllabusQuery(Guid cohortId)
    : IRequest<Result<SyllabusResponse>>;
}
