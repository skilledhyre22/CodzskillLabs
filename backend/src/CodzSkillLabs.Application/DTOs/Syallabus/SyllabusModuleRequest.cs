using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Syallabus
{
    public class SyllabusModuleRequest
    {
        public string ModuleName { get; set; } = string.Empty;
        public List<SyllabusTopicRequest> Topics { get; set; } = [];
    }
}
