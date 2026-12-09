using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.ImageKit
{
    public class StorageUploadResponse
    {
        public string FileId { get; set; } = string.Empty;

        public string FileName { get; set; } = string.Empty;

        public string FileUrl { get; set; } = string.Empty;
    }
}
