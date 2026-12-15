using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.CohortSyllabus.Queries;

public record DownloadSyallabusQuery(Guid cohortId)
    : IRequest<Result<byte[]>>;