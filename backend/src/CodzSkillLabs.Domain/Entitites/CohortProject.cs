using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;
using CodzSkillLabs.Domain.Common;

namespace CodzSkillLabs.Domain.Entitites
{
    public class CohortProject : BaseEntity
    {
        public Guid CohortId { get; set; }

        [ForeignKey(nameof(CohortId))]
        public Cohort Cohort { get; set; } = null!;

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string? Technologies { get; set; }
    }
}
