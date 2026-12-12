using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;
using CodzSkillLabs.InfraStructure.Data;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class CandidateRepository(CodzSkillLabsDbContext context) : BaseRepository<Candidate>(context), ICandidateRepository
    {
        public async Task<CandidateResponse> GetMyProfile(Guid userId)
        {
            var query = @"
            SELECT
                C.Id,
                C.UserId,
                U.FirstName + ' ' + U.LastName AS FullName,
                U.Email,
                C.CreatedAt,
                AF.FilePath
            FROM Candidates C
            INNER JOIN Users U ON C.UserId = U.Id
            LEFT JOIN AppFiles AF
                ON C.Id = AF.EntityId
                AND AF.AppModule = @appModule
            WHERE C.UserId = @userId";

            return await FirstOrDefaultAsync<CandidateResponse>(
                query,
                new
                {
                    userId,
                    appModule = AppModule.Candidate
                });
        }
    }
}
