using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface ICandidateRepository:IBaseRepository<Candidate>
    {
        Task<CandidateResponse> GetMyProfile(Guid userId);
    }
}
