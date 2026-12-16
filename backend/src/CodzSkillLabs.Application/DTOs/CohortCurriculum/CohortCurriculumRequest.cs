using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.CohortCurriculum
{
    public class CohortCurriculumRequest
    {
        public Guid CohortId { get; set; }
        public string WeekNumber { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }

    public class CohortCurriculumResponse
    {
        public Guid Id { get; set; }
        public string WeekNumber { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }

    public class UpdateCohortCurriculumRequest
    {
        public Guid Id { get; set; }
        public string WeekNumber { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }
}
