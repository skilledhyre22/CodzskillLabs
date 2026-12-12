using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.ImageKit;
using Microsoft.AspNetCore.Http;

namespace CodzSkillLabs.Application.Interfaces.IStorageService
{
    public interface IStorageService
    {
        ImageKitAuthResponse GetUploadAuthentication();

        Task<StorageUploadResponse> UploadFileAsync(
       IFormFile file,
       string fileName);

        Task<List<StorageUploadResponse>> UploadMultipleFilesAsync(
        IFormFileCollection files);

        Task<StorageUploadResponse> UpdateFileAsync(
            IFormFile file,
            string fileName,
            string oldFileId);

        Task<bool> DeleteFileAsync(string fileId);
        }
    }

