using CodzSkillLabs.Application.Identity;
using CodzSkillLabs.Application.Interfaces;
using CodzSkillLabs.Application.Interfaces.IAppEncryption;
using CodzSkillLabs.Application.Interfaces.IJWTProvider;
using CodzSkillLabs.Application.Interfaces.IPdfService;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService.IEmailService.Settings;
using CodzSkillLabs.Application.Interfaces.IStorageService;
using CodzSkillLabs.Application.Interfaces.IStorageService.Settings;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Interfaces.TemplateRenderer;
using CodzSkillLabs.Infrastructure.StorageService;
using CodzSkillLabs.InfraStructure.Data;
using CodzSkillLabs.InfraStructure.Identity;
using CodzSkillLabs.InfraStructure.Repositories;
using CodzSkillLabs.InfraStructure.Services;
using CodzSkillLabs.InfraStructure.TemplateRenderer;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace CodzSkillLabs.InfraStructure
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddPersistanceService(this IServiceCollection services,IConfiguration configuration)
        {
            services.AddDbContext<CodzSkillLabsDbContext>(options =>
            {
                options.UseSqlServer(
                    configuration.GetConnectionString(
                        nameof(CodzSkillLabsDbContext)));
            });

            services.AddScoped<IAuthRepository, AuthRepository>();
            services.AddScoped<IRoleRepository, RoleRepository>();
            services.AddScoped<IUserRoleRepository, UserRoleRepository>();
            services.AddScoped<IAppEncryption, AppEncryption.AppEncryption>();
            services.AddScoped<IHttpContextService, HttpContextService>();
            services.AddScoped<IJWTProvider, JWTProvider.JWTProvider>();
            services.AddScoped<IUnitOfWork, UnitOfWork>();
            services.AddScoped<ITrainerRepository, TrainerRepository>();
            services.AddScoped<ICourseRepository, CourseRepository>();
            services.AddScoped<IErrorLogRepository, ErrorLogRepository>();
            services.AddScoped<ICandidateRepository, CandidateRepository>();
            services.AddScoped<ICohortRepository, CohortRepository>();
            services.AddScoped<IUserPermissionRepository, UserPermissionRepository>();
            services.AddScoped<IPermissionRepository, PermissionRepository>();
            services.AddScoped<IRolePermissionRepository, RolePermissionRepository>();
            services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
            services.AddScoped<IEmailService,EmailService.EmailService>();
            services.AddScoped<IEmailTemplateRenderer, EmailTemplateRenderer>();
            services.AddScoped<IStorageService, ImageKitStorageService>();
            services.AddScoped<IAppFileRepository, AppFileRepository>();
            services.Configure<ImageKItSettings>(configuration.GetSection("ImageKitSettings"));
            services.AddScoped<ICohortCurriculumRepository, CohortCurriculumRepository>();
            services.AddScoped<ICohortScheduleRepository, CohortScheduleRepository>();
            services.AddScoped<ICohortFaqRepository, CohortFaqRepository>();
            services.AddScoped<ICohortProjectRepository, CohortProjectRepository>();
            services.AddScoped<IPdfService, PdfService>();
            services.AddScoped<ISyallabusRepository, SyallabusRepository>();
            services.AddScoped<ICohortEnrollmentRepository, CohortEnrollmentRepository>();
            return services;
        }
    }
}
