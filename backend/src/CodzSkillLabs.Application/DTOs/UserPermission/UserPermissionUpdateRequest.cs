    using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.UserPermission
{
    public class UserPermissionUpdateRequest
    {
        public Guid Id { get; set; }
        public bool IsGranted { get; set; }
    }
}
