using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Enums;
using Microsoft.AspNetCore.Http;

namespace CodzSkillLabs.Application.DTOs.Course
{
    public class CourseRequest
    {
            public string Title { get; set; } = string.Empty;

            public string? Description { get; set; } = string.Empty;

            public CourseCategory Category { get; set; }

            public decimal Price { get; set; }

            public string? BadgeLabel { get; set; }

            public IFormFileCollection? Files {  get; set; }

        }
    }
