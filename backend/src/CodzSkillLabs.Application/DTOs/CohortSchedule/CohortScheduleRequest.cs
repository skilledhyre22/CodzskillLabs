using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.CohortSchedule
{
    public class CohortScheduleRequest
    {
        public Guid CohortId { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Time { get; set; } = string.Empty;
    }

    public class CohortScheduleResponse
    {
        public Guid Id { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Time { get; set; } = string.Empty;
    }

    public class UpdateCohortScheduleRequest
    {
        public Guid Id { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Time { get; set; } = string.Empty;
    }

}
