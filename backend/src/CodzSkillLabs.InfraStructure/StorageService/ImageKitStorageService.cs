using CodzSkillLabs.Application.DTOs.ImageKit;
using CodzSkillLabs.Application.Interfaces.IStorageService;
using CodzSkillLabs.Application.Interfaces.IStorageService.Settings;
using Imagekit;
using Imagekit.Models.Files;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;

namespace CodzSkillLabs.Infrastructure.StorageService;

public class ImageKitStorageService : IStorageService
{
    private readonly ImageKitClient _imageKitClient;
    private readonly ImageKItSettings _settings;

    public ImageKitStorageService(IOptions<ImageKItSettings> options)
    {
        _settings = options.Value;

      
        _imageKitClient = new ImageKitClient
        {
            PrivateKey = _settings.PrivateKey
        };
    }

    public async Task<bool> DeleteFileAsync(string fileId)
    {
        await _imageKitClient.Files.Delete(fileId);

        return true;
    }

    public ImageKitAuthResponse GetUploadAuthentication()
    {
        var authParams = _imageKitClient.Helper.GetAuthenticationParameters();

        return new ImageKitAuthResponse
        {
            Token = authParams.Token,
            Expire = authParams.Expire,
            Signature = authParams.Signature,
            PublicKey = _settings.PublicKey
        };
    }

    public async Task<StorageUploadResponse> UpdateFileAsync(
       IFormFile file,
       string fileName,
       string oldFileId)
    {
        var newFile = await UploadFileAsync(file, fileName);

        await DeleteFileAsync(oldFileId);

        return newFile;
    }

    public async Task<StorageUploadResponse> UploadFileAsync(
      IFormFile file,
      string fileName)
    {
        using var stream = file.OpenReadStream();

        var parameters = new FileUploadParams
        {
            File = stream,
            FileName = fileName
        };

        var response = await _imageKitClient.Files.Upload(parameters);

        return new StorageUploadResponse
        {
            FileId = response.FileID!,
            FileName = response.Name!,
            FileUrl = response.Url!
        };
    }

    public async Task<List<StorageUploadResponse>> UploadMultipleFilesAsync(
    IFormFileCollection files)
    {
        var uploadedFiles = new List<StorageUploadResponse>();

        foreach (var file in files)
        {
            using var stream = file.OpenReadStream();

            var parameters = new FileUploadParams
            {
                File = stream,
                FileName = file.FileName
            };

            var response = await _imageKitClient.Files.Upload(parameters);

            uploadedFiles.Add(new StorageUploadResponse
            {
                FileId = response.FileID!,
                FileName = response.Name!,
                FileUrl = response.Url!
            });
        }

        return uploadedFiles;
    }
}