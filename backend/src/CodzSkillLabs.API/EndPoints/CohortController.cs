
using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.Features.Cohorts.Commands.AssignTrainerToCohort;
using CodzSkillLabs.Application.Features.Cohorts.Commands.ChangeCohortTrainer;
using CodzSkillLabs.Application.Features.Cohorts.Commands.CreateCohort;
using CodzSkillLabs.Application.Features.Cohorts.Commands.RemoveTrainerFromCohort;
using CodzSkillLabs.Application.Features.Cohorts.Commands.ToggleCohortVisibility;
using CodzSkillLabs.Application.Features.Cohorts.Commands.UpdateCohort;
using CodzSkillLabs.Application.Features.Cohorts.Commands.UpdateCohortSatus;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetAllCohorts;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetCohortByCourseId;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetCohortById;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetCohortBySpecificUser;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetCohortTrainer;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetPublicCohorts;
using CodzSkillLabs.Application.Features.Cohorts.Queries.GetPublishedCohorts;
using CodzSkillLabs.Application.Utility;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class CohortController(ISender sender) : ControllerBase
    {
        [HttpPost("create-cohort")]
        public async Task<Result<CohortResponse>> CreateCohort(
            [FromBody] CohortRequest model)
        {
            return await sender.Send(new CreateCohortCommand(model));
        }

        [HttpPut("update-cohort/{id:guid}")]
        public async Task<Result<CohortResponse>> UpdateCohort(
            Guid id,
            [FromBody] CohortUpdateRequest model)
        {
            return await sender.Send(new UpdateCohortCommand(model));
        }

        [HttpPut("update-status/{id:guid}")]
        public async Task<Result<CohortResponse>> UpdateCohortStatus(
            Guid id,
            [FromBody] CohortUpdateStatus model)
        {
            return await sender.Send(new UpdateCohortStatusCommand(model));
        }

        [HttpGet("all-cohorts")]
        public async Task<Result<IEnumerable<CohortResponse>>> GetAllCohorts()
        {
            return await sender.Send(new GetAllCohortsQuery());
        }

        [HttpGet("cohort/{id:guid}")]
        public async Task<Result<CohortResponse>> GetCohortById(Guid id)
        {
            return await sender.Send(new GetCohortByIdQuery(id));
        }

        [HttpGet("course-id/{id:guid}")]
        public async Task<Result<IEnumerable<CohortResponse>>> GetCohortByCourseId(Guid id)
        {
            return await sender.Send(new GetCohortByCourseIdQuery(id));
        }

        [HttpGet("by-specific-user")]
        public async Task<Result<IEnumerable<CohortResponse>>> GetCohortBySpecificUser()
        {
            return await sender.Send(new GetCohortBySpecificUserQuery());
        }

        [HttpGet("published-cohorts")]
        public async Task<Result<IEnumerable<CohortResponse>>> GetPublishedCohorts()
        {
            return await sender.Send(new GetPublishedCohortsQuery());
        }

        [AllowAnonymous]
        [HttpGet("get-cohort-trainer/{cohortId:guid}")]
        public async Task<Result<CohortTrainerResponse>> GetCohortTrainer(Guid cohortId)
        {
            return await sender.Send(new GetCohortTrainerQuery(cohortId));
           
        }

        [HttpPost("assign-trainer-to-cohort")]
        public async Task<Result<AssignTrainerResponse>> AssignTrainerToCohort(
            [FromBody] AssignTrainerToCohortCommand request)
        {
            return await sender.Send(new AssignTrainerToCohortCommand(request.cohortId,request.trainerId));
        }

        [HttpPut("change-trainer-to-cohort")]
        public async Task<Result<AssignTrainerResponse>> ChangeCohortTrainer(
            [FromBody] ChangeCohortTrainerCommand request)
        {
            return await sender.Send(new ChangeCohortTrainerCommand(request.cohortId,request.trainerId));
        }

        [HttpDelete("remove-trainer-from-cohort/{cohortId:guid}")]
        public async Task<Result<AssignTrainerResponse>> RemoveTrainerFromCohort(Guid cohortId)
        {
            return await sender.Send(new RemoveTrainerFromCohortCommand(cohortId));
            
        }

        [HttpPut("toggle-cohort-visibility/{cohortId:guid}")]
        public async Task<Result<bool>> ToggleCohortVisibility(Guid cohortId)
        {
            return await sender.Send(new ToggleCohortVisibilityCommand(cohortId));
            
        }

        [AllowAnonymous]
        [HttpGet("get-public-cohorts/{id:guid}")]
        public async Task<Result<IEnumerable<CohortResponse>>> GetPublicCohorts(Guid id)
        {
            return await sender.Send(new GetPublicCohortsQuery(id));
        }
    }
}
