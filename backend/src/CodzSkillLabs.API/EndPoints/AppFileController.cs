using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CodzSkillLabs.API.EndPoints
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class AppFileController(IAppFileService appFileService) : ControllerBase
    {
        [HttpPost("add-file")]
        public async Task<Result<AppFileResponse>> AddFile([FromForm]IFormFile file,[FromForm] Guid entityId,[FromForm] AppModule appModule)
        {
            return await appFileService.AddFile(file, entityId, appModule);

        }

        [HttpPut("update-file")]
        public async Task<Result<AppFileResponse>> UpdateFile(
           [FromForm] IFormFile file,
           [FromForm] Guid entityId,
           [FromForm] AppModule appModule)
        {
            return await appFileService.UpdateFile(file, entityId, appModule);


        }

        [HttpDelete("delete-file")]
        public async Task<Result<bool>> DeleteFile([FromQuery]Guid entityId,[FromQuery] AppModule appModule)
        {
            return await appFileService.DeleteFile(entityId, appModule);

        }

        [HttpPost("add-multiple-files")]
        public async Task<Result<List<AppFileResponse>>> AddMultipleFiles([FromForm]IFormFileCollection files,[FromForm]Guid entityId,[FromForm]AppModule appModule)
        {
            return await appFileService.AddMultipleFiles(files, entityId, appModule);
        }
    }
}
