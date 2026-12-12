using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.AppFile;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IStorageService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;
using Microsoft.AspNetCore.Http;

namespace CodzSkillLabs.Application.Services
{
    public class AppFileService(
      IAppFileRepository appFileRepository,
      ITrainerRepository trainerRepository,
      IUnitOfWork unitOfWork,
      IStorageService storageService) : IAppFileService
    {
        public async Task<Result<AppFileResponse>> AddFile(
            IFormFile file,
            Guid entityId,
            AppModule appModule)
        {
           
            if (file is null || file.Length == 0)
                return Result<AppFileResponse>.Failure("Please select a file.", 400);

            if (appModule == AppModule.Trainer)
            {
                var trainer = await trainerRepository
                    .FirstOrDefaultAsync(x => x.Id == entityId);

                if (trainer is null)
                    return Result<AppFileResponse>.Failure("Trainer not found.", 404);
            }

            var existingFile = await appFileRepository.FirstOrDefaultAsync(
                x => x.EntityId == entityId && x.AppModule == appModule);

            if (existingFile != null)
                return Result<AppFileResponse>.Failure("File already exists.", 400);

            var uploadResult = await storageService.UploadFileAsync(
                file,
                file.FileName);

            var appFile = new AppFile
            {
                EntityId = entityId,
                FileId =  uploadResult.FileId,
                FileName = uploadResult.FileName,
                FilePath = uploadResult.FileUrl,
                FileType = file.ContentType,
                AppModule = appModule
            };

            await appFileRepository.AddAsync(appFile);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
            {
                await storageService.DeleteFileAsync(uploadResult.FileId);

                return Result<AppFileResponse>.Failure("File upload failed.", 400);
            }

            var response = new AppFileResponse
            {
                Id = appFile.Id,
                EntityId = appFile.EntityId,
                FileName = appFile.FileName,
                FilePath = appFile.FilePath,
                FileType = appFile.FileType,
                FileId=appFile.FileId,
                AppModule = appFile.AppModule
            };

            return Result<AppFileResponse>.Success(
                response,
                "File uploaded successfully.",
                200);
        }
        public async Task<Result<List<AppFileResponse>>> AddMultipleFiles(
            IFormFileCollection files,
            Guid entityId,
            AppModule appModule)
        {
            if (files == null || files.Count == 0)
                return Result<List<AppFileResponse>>.Failure(
                    "Please select at least one file.", 400);

            if (entityId == Guid.Empty)
                return Result<List<AppFileResponse>>.Failure(
                    "Invalid Entity Id.", 400);

            var uploadedFiles = await storageService.UploadMultipleFilesAsync(files);

            var appFiles = uploadedFiles.Select((file, index) => new AppFile
            {
                EntityId = entityId,
                AppModule = appModule,
                FileId = file.FileId,
                FileName = file.FileName,
                FilePath = file.FileUrl,
                FileType = files[index].ContentType
            }).ToList();

            await appFileRepository.AddRangeAsync(appFiles);

            await unitOfWork.SaveChangesAsync();

            var response = appFiles.Select(file => new AppFileResponse
            {
                Id = file.Id,
                EntityId = file.EntityId,
                AppModule = file.AppModule,
                FileId = file.FileId,
                FileName = file.FileName,
                FilePath = file.FilePath,
                FileType = file.FileType
            }).ToList();

            return Result<List<AppFileResponse>>.Success(
                response, "Files uploaded successfully.", 200);
        }

        public async Task<Result<bool>> DeleteFile(
     Guid entityId,
     AppModule appModule)
        {
            
            var existingFile = await appFileRepository.FirstOrDefaultAsync(
                x => x.EntityId == entityId && x.AppModule == appModule);

            if (existingFile is null)
                return Result<bool>.Failure("File not found.", 404);

            
            var fileId = existingFile.FileId;

            await appFileRepository.DeleteAsync(existingFile);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
                return Result<bool>.Failure("File deletion failed.", 400);

           
            var isDeleted = await storageService.DeleteFileAsync(fileId);

            if (!isDeleted)
                return Result<bool>.Failure(
                    "Database record deleted, but ImageKit file cleanup failed.",
                    500);

            return Result<bool>.Success(
                true,
                "File deleted successfully.",
                200);
        }

        public async Task<Result<AppFileResponse>> UpdateFile(
     IFormFile file,
     Guid entityId,
     AppModule appModule)
        {
            
            if (file == null || file.Length == 0)
                return Result<AppFileResponse>.Failure("Please select a file.", 400);

           
            if (appModule == AppModule.Trainer)
            {
                var trainer = await trainerRepository.FirstOrDefaultAsync(
                    x => x.Id == entityId);

                if (trainer == null)
                    return Result<AppFileResponse>.Failure("Trainer not found.", 404);
            }

            var existingFile = await appFileRepository.FirstOrDefaultAsync(
                x => x.EntityId == entityId && x.AppModule == appModule);

            if (existingFile == null)
                return Result<AppFileResponse>.Failure("File not found.", 404);

            var oldFileId = existingFile.FileId;

           
            var uploadResult = await storageService.UploadFileAsync(
                file,
                file.FileName);

            
            existingFile.FileId = uploadResult.FileId;
            existingFile.FileName = uploadResult.FileName;
            existingFile.FilePath = uploadResult.FileUrl;
            existingFile.FileType = file.ContentType;

            await appFileRepository.UpdateAsync(existingFile);

            var result = await unitOfWork.SaveChangesAsync();

            if (result <= 0)
            {
                await storageService.DeleteFileAsync(uploadResult.FileId);

                return Result<AppFileResponse>.Failure("File update failed.", 400);
            }

            await storageService.DeleteFileAsync(oldFileId);

           
            var response = new AppFileResponse
            {
                Id = existingFile.Id,
                EntityId = existingFile.EntityId,
                FileId = existingFile.FileId,
                FileName = existingFile.FileName,
                FilePath = existingFile.FilePath,
                FileType = existingFile.FileType,
                AppModule = existingFile.AppModule
            };

            return Result<AppFileResponse>.Success(
                response,
                "File updated successfully.",
                200);
        }
    }
}

