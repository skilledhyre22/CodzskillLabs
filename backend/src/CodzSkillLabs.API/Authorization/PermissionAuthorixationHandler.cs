using CodzSkillLabs.Application.Identity;
using CodzSkillLabs.Application.Interfaces.IRepository;
using Microsoft.AspNetCore.Authorization;

namespace CodzSkillLabs.API.Authorization
{
    public class PermissionAuthorizationHandler(
        IHttpContextService httpContextService,
        IUserPermissionRepository userPermissionRepository,
        IUserRoleRepository userRoleRepository,
        IRolePermissionRepository rolePermissionRepository
    ) : AuthorizationHandler<PermissionRequirement>
    {
        protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context,PermissionRequirement requirement)
        {
            var userId = httpContextService.GetUserId();

            if (userId == Guid.Empty)
                return;

            var userPermission =
                await userPermissionRepository.FirstOrDefaultAsync(
                    x => x.UserId == userId &&
                         x.Permission.Name == requirement.Permission);

            if (userPermission is not null)
            {
                if (userPermission.IsGranted)
                    context.Succeed(requirement);

                return;
            }

            var userRoles = await userRoleRepository.GetAllAsync();

            var assignedRoles = userRoles
                .Where(x => x.UserId == userId);

            foreach (var userRole in assignedRoles)
            {
                var rolePermission =
                    await rolePermissionRepository.FirstOrDefaultAsync(
                        x => x.RoleId == userRole.RoleId &&
                             x.Permission.Name == requirement.Permission);

                if (rolePermission is not null)
                {
                    context.Succeed(requirement);
                    return;
                }
            }
        }
    }
}