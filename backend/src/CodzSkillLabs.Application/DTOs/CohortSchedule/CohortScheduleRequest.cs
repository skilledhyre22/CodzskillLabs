
namespace CodzSkillLabs.Application.DTOs.CohortSchedule
{
    public class CohortScheduleRequest
    {
        public Guid CohortId { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public TimeOnly StartTime { get; set; }
        public TimeOnly EndTime { get; set; }
    }

    public class CohortScheduleResponse
    {
        public Guid Id { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public TimeOnly StartTime { get; set; }
        public TimeOnly EndTime { get; set; }
    }

    public class UpdateCohortScheduleRequest
    {
        public Guid Id { get; set; }
        public string Day { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public TimeOnly StartTime { get; set; }
        public TimeOnly EndTime { get; set; }
    }
}
