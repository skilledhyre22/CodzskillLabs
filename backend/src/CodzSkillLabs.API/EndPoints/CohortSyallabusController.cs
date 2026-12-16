using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Features.CohortSyllabus.Queries;
using CodzSkillLabs.Application.Features.Syallabus.Commands.AddSyallabus;
using CodzSkillLabs.Application.Features.Syallabus.Commands.DeleteSyallabus;
using CodzSkillLabs.Application.Features.Syallabus.Commands.UpdateSyallabus;
using CodzSkillLabs.Application.Features.Syallabus.Queries.GetSyallabus;
using CodzSkillLabs.Application.Utility;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints;

[Route("api/[controller]")]
[ApiController]
public class CohortSyallabusController(ISender sender) : ControllerBase
{
    [HttpPost("create-syallabus/{cohortId:guid}")]
    public async Task<Result<SyllabusResponse>> AddSyllabus(
        Guid cohortId,
        [FromBody] SyllabusRequest model)
    {
        return await sender.Send(new AddSyllabusCommand(cohortId, model));
    }

    [HttpGet("get-syallabus/{cohortId:guid}")]
    public async Task<Result<SyllabusResponse>> GetSyllabus(Guid cohortId)
    {
        return await sender.Send(new GetSyllabusQuery(cohortId));
    }

    [HttpPut("update-syallabus/{cohortId:guid}")]
    public async Task<Result<SyllabusResponse>> UpdateSyllabus(
        Guid cohortId,
        [FromBody] SyllabusRequest model)
    {
        return await sender.Send(new UpdateSyllabusCommand(cohortId, model));
    }

    [HttpDelete("delete-syallabus/{cohortId:guid}")]
    public async Task<Result<bool>> DeleteSyllabus(Guid cohortId)
    {
        return await sender.Send(new DeleteSyllabusCommand(cohortId));
    }

    [HttpGet("download-syallabus/{id:guid}")]
    public async Task<IActionResult> DownloadSyllabus(Guid id)
    {
        var result = await sender.Send(new DownloadSyallabusQuery(id));

        if (!result.IsSuccess)
            return StatusCode(result.StatusCode, result);

        return File(
            result.Data!,
            "application/pdf",
            "CodzSkill-Curriculum.pdf"
        );
    }
}