using System.Reflection;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace CodzSkillLabs.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplicationService(this IServiceCollection services)
        {
            services.AddAutoMapper(cfg => { },typeof(AssemblyMarker.AssemblyMarker));
            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<IRoleService, RoleService>();
            services.AddScoped<ITrainerService, TrainerService>();
            services.AddScoped<ICourseService, CourseService>();
            services.AddScoped<ICandidateService, CandidateService>();
            services.AddScoped<IPermissionService, PermissionService>();
            services.AddScoped<IRolePermissionService, RolePermissionService>();
            services.AddScoped<IUserPermissionService, UserPermissionService>();
            services.AddMediatR(cfg =>
            cfg.
            RegisterServicesFromAssembly
            (Assembly.GetExecutingAssembly()));
            services.AddScoped<IRefreshTokenService,RefreshTokenService>();
            services.AddScoped<IAppFileService,AppFileService>();
            services.AddScoped<ICohortCurriculumService,CohortCurriculumService>();
            services.AddScoped<ICohortFaqService,CohortFaqService>();
            services.AddScoped<ICohortProjectService,CohortProjectService>();
            services.AddScoped<ICohortScheduleService,CohortScheduleService>();
            services.AddScoped<ICohortEnrollmentService,CohortEnrollmentService>();
            return services;
        }
    }
}
