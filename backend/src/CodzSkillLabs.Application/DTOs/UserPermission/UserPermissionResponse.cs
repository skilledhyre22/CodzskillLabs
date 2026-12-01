using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.UserPermission
{
    public class UserPermissionResponse
    {
        
            public Guid Id { get; set; }
            public Guid UserId { get; set; }
            public string UserName { get; set; } = string.Empty;
            public Guid PermissionId { get; set; }
            public string PermissionName { get; set; } = string.Empty;
            public bool IsGranted { get; set; }
        }
    }

