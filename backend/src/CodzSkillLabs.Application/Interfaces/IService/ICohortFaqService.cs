using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.CohortFaq;
using CodzSkillLabs.Application.Utility;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface ICohortFaqService
    {
        Task<Result<CohortFAQResponse>> AddCohortFAQ(CohortFAQRequest model);

        Task<Result<IEnumerable<CohortFAQResponse>>> GetCohortFAQs();

        Task<Result<CohortFAQResponse>> GetCohortFAQById(Guid id);

        Task<Result<CohortFAQResponse>> UpdateCohortFAQ(UpdateCohortFAQRequest model);

        Task<Result<CohortFAQResponse>> DeleteCohortFAQById(Guid id);
    }
}
