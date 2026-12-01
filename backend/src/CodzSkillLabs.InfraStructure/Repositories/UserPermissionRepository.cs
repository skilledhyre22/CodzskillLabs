using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.InfraStructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CodzSkillLabs.InfraStructure.Repositories
{
    public class UserPermissionRepository(CodzSkillLabsDbContext context) : BaseRepository<UserPermission>(context), IUserPermissionRepository
    {
        public async  Task<IEnumerable<UserPermissionResponse>> GetAllUserPermissions()
        {
            var result = from up in context.UserPermissions
                         join u in context.Users
                         on
                         up.UserId equals u.Id
                         join
                         p in context.Permissions
                         on
                         up.PermissionId equals p.Id
                         select new UserPermissionResponse()
                         {
                             Id=up.Id,
                             PermissionId=p.Id,
                             PermissionName=p.Name,
                             UserName=u.FirstName + " " + u.LastName,
                             UserId=u.Id,
                             IsGranted=up.IsGranted
                         };
            return await result.ToListAsync();
        }

        public async Task<UserPermissionResponse> GetUserPermissionById(Guid id)
        {
            var result= await ( from up in context.UserPermissions
                         join u in context.Users
                         on
                         up.UserId equals u.Id
                         join
                         p in context.Permissions
                         on
                         up.PermissionId equals p.Id
                         where up.Id== id
                         select new UserPermissionResponse()
                         {
                             Id = up.Id,
                             PermissionId = p.Id,
                             PermissionName = p.Name,
                             UserName = u.FirstName + " " + u.LastName,
                             UserId = u.Id,
                             IsGranted = up.IsGranted
                         }).FirstOrDefaultAsync();

            return result!;
        }
    }
}
