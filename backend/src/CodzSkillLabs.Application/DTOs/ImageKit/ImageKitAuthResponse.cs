using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.ImageKit
{
    public class ImageKitAuthResponse
    {
        public string Token { get; set; } = string.Empty;
        public long Expire { get; set; }
        public string Signature { get; set; } = string.Empty;
        public string PublicKey { get; set; } = string.Empty;
    }
}
