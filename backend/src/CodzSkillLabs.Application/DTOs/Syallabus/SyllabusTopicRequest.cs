using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Syallabus
{
    public class SyllabusTopicRequest
    {
        public string Title { get; set; } = string.Empty;
        public List<string> Subtopics { get; set; } = [];
    }
}
