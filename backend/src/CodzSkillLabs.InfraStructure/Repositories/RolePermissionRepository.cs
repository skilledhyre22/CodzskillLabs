using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class RolePermissionRepository(CodzSkillLabsDbContext context) : BaseRepository<RolePermission>(context), IRolePermissionRepository
    {
        public async Task<IEnumerable<RolePermissionResponse>> GetAllPermissionRoles()
        {
            var result = from rp in context.RolePermissions
                         join r in context.Roles
                         on
                         rp.RoleId equals r.Id
                         join p in context.Permissions
                         on
                         rp.PermissionId equals p.Id
                         select new RolePermissionResponse()
                         {
                              Id = rp.Id,
                              PermissionId=p.Id,
                              RoleId=r.Id,
                              PermissionName=p.Name,
                              RoleName=r.Name
                         };

            return await result.ToListAsync();
        }

        public async Task<RolePermissionResponse?> GetPermissionRoleById(Guid id)
        {
            var result = await (
                from rp in context.RolePermissions
                join r in context.Roles
                    on rp.RoleId equals r.Id
                join p in context.Permissions
                    on rp.PermissionId equals p.Id
                where rp.Id == id
                select new RolePermissionResponse()
                {
                    Id = rp.Id,
                    PermissionId = p.Id,
                    RoleId = r.Id,
                    PermissionName = p.Name,
                    RoleName = r.Name
                }
            ).FirstOrDefaultAsync();

            return result;
        }
    }
}
