using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICandidateService
    {
        Task<Result<CandidateResponse>> GetMyProfile();
    }
}
