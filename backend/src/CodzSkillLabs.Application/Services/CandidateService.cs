using System;
using System.Collections.Generic;
using System.Text;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Application.Identity;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using Microsoft.AspNetCore.Http.Connections.Features;

namespace CodzSkillLabs.Application.Services
{
    public class CandidateService(ICandidateRepository candidateRepository,IMapper mapper,IUnitOfWork unitOfWork,IHttpContextService httpContextService) : ICandidateService
    {
        public async Task<Result<CandidateResponse>> GetMyProfile()
        {
            var userId = httpContextService.GetUserId();

            if (userId == Guid.Empty)
                return Result<CandidateResponse>.Failure(
                    "Unauthorized user.", 401);

            var profile = await candidateRepository.GetMyProfile(userId);

            if (profile == null)
                return Result<CandidateResponse>.Failure(
                    "Candidate profile not found.", 404);

            return Result<CandidateResponse>.Success(
                profile,
                "Profile fetched successfully.",
                200);
        }
    }
}
