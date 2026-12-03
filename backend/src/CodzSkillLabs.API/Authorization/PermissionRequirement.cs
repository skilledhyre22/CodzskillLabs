using Microsoft.AspNetCore.Authorization;

namespace CodzSkillLabs.API.Authorization
{
    public class PermissionRequirement:IAuthorizationRequirement
    {
        public string Permission {  get;}
        public PermissionRequirement(string permission)
        {
            Permission = permission;
        }
    }
}
