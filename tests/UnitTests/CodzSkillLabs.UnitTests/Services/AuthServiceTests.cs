
using AutoMapper;
using CodzSkillLabs.Application.DTOs.Auth;
using CodzSkillLabs.Application.Identity;
using CodzSkillLabs.Application.Interfaces.IAppEncryption;
using CodzSkillLabs.Application.Interfaces.IJWTProvider;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IService.IEmailService.Settings;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Interfaces.TemplateRenderer;
using CodzSkillLabs.Application.Services;
using CodzSkillLabs.Domain.Entitites;
using Microsoft.Extensions.Configuration;
using Moq;
using Xunit;

namespace CodzSkillLabs.UnitTests.Services
{
    public class AuthServiceTests
    {
        private readonly Mock<IAuthRepository> _authRepository;
        private readonly Mock<IUnitOfWork> _unitOfWork;
        private readonly AuthService _authService;

        public AuthServiceTests()
        {
            _authRepository = new Mock<IAuthRepository>();
            _unitOfWork = new Mock<IUnitOfWork>();

            var mapper = new Mock<IMapper>();
            var appEncryption = new Mock<IAppEncryption>();
            var roleRepository = new Mock<IRoleRepository>();
            var userRoleRepository = new Mock<IUserRoleRepository>();
            var jwtProvider = new Mock<IJWTProvider>();
            var httpContextService = new Mock<IHttpContextService>();
            var configuration = new Mock<IConfiguration>();
            var candidateRepository = new Mock<ICandidateRepository>();
            var refreshTokenRepository = new Mock<IRefreshTokenRepository>();
            var emailTemplateRenderer = new Mock<IEmailTemplateRenderer>();
            var emailService = new Mock<IEmailService>();

            _authService = new AuthService(
                _authRepository.Object,
                mapper.Object,
                _unitOfWork.Object,
                appEncryption.Object,
                roleRepository.Object,
                userRoleRepository.Object,
                jwtProvider.Object,
                httpContextService.Object,
                configuration.Object,
                candidateRepository.Object,
                refreshTokenRepository.Object,
                emailTemplateRenderer.Object,
                emailService.Object
            );
        }

        [Fact]
        public async Task GetUserById_WhenUserExists_ReturnsSuccess()
        {
            // Arrange
            var userId = Guid.NewGuid();

            var user = new UserDetailsResponse
            {
                Id = userId,
                FirstName = "Mohit",
                LastName = "Nijhawan",
                Email = "mohit@example.com"
            };

            _authRepository
                .Setup(x => x.GetUserByIdForSuperAdmin(userId))
                .ReturnsAsync(user);

            // Act
            var result = await _authService.GetUserById(userId);

            // Assert
            Assert.True(result.IsSuccess);
            Assert.Equal(200, result.StatusCode);
            Assert.Equal("Specific User Fetched", result.Message);
            Assert.Equal(userId, result.Data!.Id);
        }

        [Fact]
        public async Task GetUserById_WhenUserDoesNotExist_ReturnsFailure()
        {
            // Arrange
            var userId = Guid.NewGuid();

            _authRepository
                .Setup(x => x.GetUserByIdForSuperAdmin(userId))
                .ReturnsAsync((UserDetailsResponse?)null);

            // Act
            var result = await _authService.GetUserById(userId);

            // Assert
            Assert.False(result.IsSuccess);
            Assert.Equal(404, result.StatusCode);
            Assert.Equal("No user found to fetch", result.ProblemDetails.Title);
            Assert.Null(result.Data);
        }

        [Fact]
        public async Task DeleteUser_WhenUserDoesNotExist_ReturnsFailure()
        {
            // Arrange
            var userId = Guid.NewGuid();

            _authRepository
                .Setup(x => x.GetUserById(userId))
                .ReturnsAsync((User?)null);

            // Act
            var result = await _authService.DeleteUser(userId);

            // Assert
            Assert.False(result.IsSuccess);
            Assert.Equal(404, result.StatusCode);
            Assert.False(result.Data);
        }

        [Fact]
        public async Task DeleteUser_WhenUserAlreadyDeleted_ReturnsFailure()
        {
            // Arrange
            var userId = Guid.NewGuid();

            var user = new User
            {
                Id = userId,
                IsDeleted = true
            };

            _authRepository
                .Setup(x => x.GetUserById(userId))
                .ReturnsAsync(user);

            // Act
            var result = await _authService.DeleteUser(userId);

            // Assert
            Assert.False(result.IsSuccess);
            Assert.Equal(400, result.StatusCode);
            Assert.False(result.Data);
        }

        [Fact]
        public async Task DeleteUser_WhenUserExists_ReturnsSuccess()
        {
            // Arrange
            var userId = Guid.NewGuid();

            var user = new User
            {
                Id = userId,
                IsDeleted = false
            };

            _authRepository
                .Setup(x => x.GetUserById(userId))
                .ReturnsAsync(user);

            _authRepository
                .Setup(x => x.UpdateAsync(user))
                .Returns(Task.CompletedTask);

            _unitOfWork
                .Setup(x => x.SaveChangesAsync())
                .ReturnsAsync(1);

            // Act
            var result = await _authService.DeleteUser(userId);

            // Assert
            Assert.True(result.IsSuccess);
            Assert.Equal(200, result.StatusCode);
            Assert.True(result.Data);
            Assert.True(user.IsDeleted);
        }
    }
}
