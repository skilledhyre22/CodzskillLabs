using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.Interfaces.IStorageService.Settings
{
    public class ImageKItSettings
    {
        public string PublicKey { get; set; } = string.Empty;

        public string PrivateKey { get; set; } = string.Empty;

        public string UrlEndpoint { get; set; } = string.Empty;
    }
}
