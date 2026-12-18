using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;
using AutoMapper;
using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Application.DTOs.Auth;
using CodzSkillLabs.Application.DTOs.Candidate;
using CodzSkillLabs.Application.DTOs.Cohort;
using CodzSkillLabs.Application.DTOs.CohortCurriculum;
using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Application.DTOs.CohortFaq;
using CodzSkillLabs.Application.DTOs.CohortProject;
using CodzSkillLabs.Application.DTOs.CohortSchedule;
using CodzSkillLabs.Application.DTOs.Course;
using CodzSkillLabs.Application.DTOs.Permission;
using CodzSkillLabs.Application.DTOs.RefreshToken;
using CodzSkillLabs.Application.DTOs.Role;
using CodzSkillLabs.Application.DTOs.RolePermission;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.DTOs.Trainer;
using CodzSkillLabs.Application.DTOs.UserPermission;
using CodzSkillLabs.Application.Services;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Entitites.CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Mappings
{
    public class UserProfile:Profile
    {
        public UserProfile()
        {
            CreateMap<SignUpRequest, User>().ReverseMap();
            CreateMap<SignUpResponse, User>().ReverseMap();
            CreateMap<UserProfileResponse, User>().ReverseMap();
            CreateMap<UserUpdateRequest, User>().ReverseMap();
            CreateMap<UserListResponse, User>().ReverseMap();
        }
    }

    public class RoleProfile:Profile
    {
        public RoleProfile()
        {
            CreateMap<RoleResponse, Role>().ReverseMap();
        }
    }

    public class CohortProfile : Profile
    {
        public CohortProfile()
        {
            CreateMap<CohortRequest, Cohort>().ReverseMap();
            CreateMap<CohortUpdateRequest, Cohort>().ReverseMap();
            CreateMap<CohortResponse, Cohort>().ReverseMap();
            CreateMap<CohortUpdateStatus, Cohort>().ReverseMap();
            CreateMap<CohortTrainerResponse, Cohort>().ReverseMap();
        }
    }
    public class TrainerProfile : Profile
    {
        public TrainerProfile()
        {
            CreateMap<TrainerRequest, Course>().ReverseMap();
            CreateMap<Trainer, TrainerResponse>().ReverseMap();
            CreateMap<TrainerUpdateRequest, Trainer>().ReverseMap();
            CreateMap<AssignTrainerResponse, Trainer>().ReverseMap();
        }
    }
    public class CourseProfile : Profile
    {
        public CourseProfile()
        {
            CreateMap<CourseRequest, Course>().ReverseMap();
            CreateMap<CourseResponse, Course>().ReverseMap();
            CreateMap<CourseUpdateRequest, Course>().ReverseMap();
        }
    }

    public class PermissionProfile : Profile
    {
        public PermissionProfile()
        {
            CreateMap<PermissionRequest, Permission>().ReverseMap();
            CreateMap<PermissionResponse, Permission>().ReverseMap();
            CreateMap<PermissionUpdateRequest, Permission>().ReverseMap();
        }
    }

    public class RolePermissionProfile : Profile
    {
        public RolePermissionProfile()
        {
            CreateMap<RolePermissionRequest, RolePermission>().ReverseMap();
            CreateMap<RolePermissionResponse, RolePermission>().ReverseMap();
            CreateMap<RolePermissionUpdateRequest, RolePermission>().ReverseMap();
        }
    }

    public class UserPermissionProfile : Profile
    {
        public UserPermissionProfile()
        {
            CreateMap<UserPermissionRequest, UserPermission>().ReverseMap();
            CreateMap<UserPermissionResponse, UserPermission>().ReverseMap();
            CreateMap<UserPermissionUpdateRequest, UserPermission>().ReverseMap();
        }
    }
    public class RefreshTokenProfile : Profile
    {
        public RefreshTokenProfile()
        {
            CreateMap<RefreshTokenResponse, RefreshToken>().ReverseMap();
        }
    }

    public class AppFile : Profile
    {
        public AppFile()
        {
            CreateMap<AppFileResponse, AppFile>().ReverseMap();
        }
    }

    public class CandidateProfile : Profile
    {
        public CandidateProfile()
        {
            CreateMap<CandidateResponse, Candidate>().ReverseMap();
        }
    }

    public class CohortCurriculumProfile : Profile
    {
        public CohortCurriculumProfile()
        {
            CreateMap<CohortCurriculumRequest, CohortCurriculum>().ReverseMap();
            CreateMap<UpdateCohortCurriculumRequest, CohortCurriculum>().ReverseMap();
            CreateMap<CohortCurriculumResponse, CohortCurriculum>().ReverseMap();
        }
    }
    public class CohortScheduleProfile : Profile
    {
        public CohortScheduleProfile()
        {
            CreateMap<CohortScheduleRequest, CohortSchedule>().ReverseMap();
            CreateMap<UpdateCohortScheduleRequest, CohortSchedule>().ReverseMap();
            CreateMap<CohortScheduleResponse, CohortSchedule>().ReverseMap();
        }
    }
    public class CohortProjectProfile : Profile
    {
        public CohortProjectProfile()
        {
            CreateMap<CohortProjectRequest, CohortProject>().ReverseMap();
            CreateMap<UpdateCohortProjectRequest, CohortProject>().ReverseMap();
            CreateMap<CohortProjectResponse, CohortProject>().ReverseMap();
        }
    }
    public class CohortFaqProfile : Profile
    {
        public CohortFaqProfile()
        {
            CreateMap<CohortFAQRequest, CohortFAQ>().ReverseMap();
            CreateMap<UpdateCohortFAQRequest, CohortFAQ>().ReverseMap();
            CreateMap<CohortFAQResponse, CohortFAQ>().ReverseMap();
        }
    }

    public class SyllabusProfile : Profile
    {
        public SyllabusProfile()
        {
            CreateMap<SyllabusRequest, Syllabus>()
                .ForMember(dest => dest.Modules,
                    opt => opt.MapFrom(src =>
                        JsonSerializer.Serialize(src.Modules)));

            CreateMap<Syllabus, SyllabusResponse>()
      .ForMember(dest => dest.Modules,
          opt => opt.MapFrom(src =>
              string.IsNullOrWhiteSpace(src.Modules)
                  ? new List<SyllabusModuleRequest>()
                  : JsonSerializer.Deserialize<List<SyllabusModuleRequest>>(src.Modules)
                      ?? new List<SyllabusModuleRequest>()));
        }
    }

    public class CohortEnrollmentProfile:Profile
    {
        public CohortEnrollmentProfile()
        {
            CreateMap<CohortEnrollmentRequest, CohortEnrollment>().ReverseMap();
            CreateMap<CohortEnrollmentResponse, CohortEnrollment>().ReverseMap();
            CreateMap<CohortEnrollmentCancelRequest, CohortEnrollment>().ReverseMap();
            CreateMap<MyCohortEnrollmentResponse, CohortEnrollment>().ReverseMap();
            CreateMap<AllCohortEnrollmentResponse, CohortEnrollment>().ReverseMap();
            CreateMap<AdminCohortEnrollmentDetailsResponse, CohortEnrollment>().ReverseMap();
        }
    }

}
