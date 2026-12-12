using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Enums;
using Microsoft.AspNetCore.Http;

namespace CodzSkillLabs.Application.Interfaces.IService
{
    public interface IAppFileService
    {
        Task<Result<AppFileResponse>> AddFile(IFormFile file, Guid entityId, AppModule appModule);
        Task<Result<AppFileResponse>> UpdateFile(IFormFile file,Guid entityId,AppModule appModule);
        Task<Result<bool>> DeleteFile(Guid entityId, AppModule appModule);

        Task<Result<List<AppFileResponse>>> AddMultipleFiles(IFormFileCollection files,Guid entityId, AppModule appModule);
    }
}
