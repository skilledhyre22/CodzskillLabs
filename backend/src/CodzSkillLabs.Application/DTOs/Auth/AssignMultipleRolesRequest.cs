using System;
using System.Collections.Generic;
using System.Text;

namespace CodzSkillLabs.Application.DTOs.Auth
{
    public class AssignMultipleRolesRequest
    {
        public Guid UserId { get; set; }
        public List<Guid> RoleIds { get; set; } = new();
    }
}
