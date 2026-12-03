using Microsoft.AspNetCore.Authorization;

namespace CodzSkillLabs.API.Authorization
{
    public class HasPermissionAttribute:AuthorizeAttribute
    {
        public HasPermissionAttribute(string permission)
        {
            Policy= permission;
        }
    }
}
