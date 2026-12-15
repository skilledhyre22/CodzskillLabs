using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;
using System.Text.Json;
using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.DTOs.Course
{
    public class CourseResponse
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description {  get; set; } = string.Empty;
        public string? BadgeLabel {  get; set; } = string.Empty;
        public decimal Price { get; set; }
        public Guid UserId { get; set; }
        public string CourseCreatedBy { get; set; }= string.Empty;
        public CourseCategory Category { get; set; }
        public CourseStatus Status { get; set; }

        public bool IsPublic { get; set; }

        public List<AppFileResponse> Images { get; set; } = new(); 

    }
}
