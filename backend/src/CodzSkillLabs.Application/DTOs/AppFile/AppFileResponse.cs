using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.DTOs.AppFile
{
    public class AppFileResponse
    {
        public Guid Id { get; set; }
        public Guid EntityId { get; set; }

        public string FileType { get; set; } = string.Empty;
        public string FileId { get; set; } = string.Empty;


        public string FilePath { get; set; } = string.Empty;

        public string FileName { get; set; } = string.Empty;

        public AppModule AppModule { get; set; }
    }
}
