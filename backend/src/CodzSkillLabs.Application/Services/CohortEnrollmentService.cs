using AutoMapper;
using CodzSkillLabs.Application.DTOs.CohortEnrollment;
using CodzSkillLabs.Application.Identity;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;
using CodzSkillLabs.Domain.Enums;

namespace CodzSkillLabs.Application.Services
{
    public class CohortEnrollmentService(
        ICohortEnrollmentRepository cohortEnrollmentRepository,
        IHttpContextService httpContextService,
        IUnitOfWork unitOfWork,
        IMapper mapper,
        ICohortRepository cohortRepository,
        ICourseRepository courseRepository,ICandidateRepository CandidateRepository
    ) : ICohortEnrollmentService
    {
        // 1. Enroll Candidate in Cohort
        public async Task<Result<CohortEnrollmentResponse>> EnrollInCohortAsync(
            CohortEnrollmentRequest model)
        {
            var cohort = await cohortRepository.FirstOrDefaultAsync(
                x => x.Id == model.CohortId);

            if (cohort == null)
                return Result<CohortEnrollmentResponse>.Failure("Cohort not found",400);

            if (cohort.Status != CohortStatus.Published)
                return Result<CohortEnrollmentResponse>.Failure("Cohort is not published",400);
            
            var course = await courseRepository.FirstOrDefaultAsync(
                x => x.Id == cohort.CourseId);

            if (course == null || course.Status != CourseStatus.Approved)
                return Result<CohortEnrollmentResponse>.Failure("Course is not approved",400);

            if (!cohort.IsPublic || !course.IsPublic)
                return Result<CohortEnrollmentResponse>.Failure("Cohort is not available", 400);

            var userId = httpContextService.GetUserId();

            // Candidate lookup required using UserId.
            var candidate = await CandidateRepository
                .FirstOrDefaultAsync(x => x.UserId == userId);

            if (candidate == null)
                return Result<CohortEnrollmentResponse>.Failure("Candidate not found", 400);

            var existingEnrollment =
                await cohortEnrollmentRepository.FirstOrDefaultAsync(
                    x => x.CandidateId == candidate.Id &&
                         x.CohortId == cohort.Id &&
                         x.Status == EnrollmentStatus.Enrolled);

            if (existingEnrollment != null)
                return Result<CohortEnrollmentResponse>.Failure(
                    "You are already enrolled in this cohort", 400);

            var enrolledCount =
                await cohortEnrollmentRepository.CountAsync(
                    x => x.CohortId == cohort.Id &&
                         x.Status == EnrollmentStatus.Enrolled);

            if (enrolledCount >= cohort.Capacity)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Cohort capacity is full", 400);

            var enrollment = new CohortEnrollment
            {
                CandidateId = candidate.Id,
                CohortId = cohort.Id,
                EnrollmentDate = DateTime.UtcNow,
                Status = EnrollmentStatus.Enrolled
            };

            await cohortEnrollmentRepository.AddAsync(enrollment);
            await unitOfWork.SaveChangesAsync();

            return Result<CohortEnrollmentResponse>.Success(
                mapper.Map<CohortEnrollmentResponse>(enrollment),
                "Successfully enrolled in cohort");
        }

        // 2. Get My Enrollments
        public async Task<Result<IEnumerable<MyCohortEnrollmentResponse>>>
           GetMyEnrollmentsAsync()
        {
            var userId = httpContextService.GetUserId();

            var candidate = await CandidateRepository
                .FirstOrDefaultAsync(x => x.UserId == userId);

            if (candidate == null)
                return Result<IEnumerable<MyCohortEnrollmentResponse>>
                    .Failure("Candidate not found",400);

            var enrollments =
                await cohortEnrollmentRepository.GetMyEnrollmentsAsync(candidate.Id);

            var response = mapper.Map<IEnumerable<MyCohortEnrollmentResponse>>(
                enrollments);

            return Result<IEnumerable<MyCohortEnrollmentResponse>>.Success(
                response,
                "Enrollments fetched successfully");
        }

        // 3. Get Enrollment By Id
        public async Task<Result<CohortEnrollmentResponse>> GetEnrollmentByIdAsync(
            Guid enrollmentId)
        {
            var userId = httpContextService.GetUserId();

            var candidate = await CandidateRepository
                .FirstOrDefaultAsync(x => x.UserId == userId);

            if (candidate == null)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Candidate not found",400);

            var enrollment =
                await cohortEnrollmentRepository.FirstOrDefaultAsync(
                    x => x.Id == enrollmentId &&
                         x.CandidateId == candidate.Id);

            if (enrollment == null)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Enrollment not found", 400);

            return Result<CohortEnrollmentResponse>.Success(
                mapper.Map<CohortEnrollmentResponse>(enrollment),
                "Enrollment fetched successfully");
        }

        // 4. Cancel Enrollment
        public async Task<Result<CohortEnrollmentResponse>> CancelEnrollmentAsync(
            CohortEnrollmentCancelRequest model)
        {
            var userId = httpContextService.GetUserId();

            var candidate = await CandidateRepository
                .FirstOrDefaultAsync(x => x.UserId == userId);

            if (candidate == null)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Candidate not found", 400);

            var enrollment =
                await cohortEnrollmentRepository.FirstOrDefaultAsync(
                    x => x.Id == model.EnrollmentId &&
                         x.CandidateId == candidate.Id);

            if (enrollment == null)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Enrollment not found", 400);

            if (enrollment.Status == EnrollmentStatus.Cancelled)
                return Result<CohortEnrollmentResponse>.Failure(
                    "Enrollment is already cancelled", 400);

            enrollment.Status = EnrollmentStatus.Cancelled;
            enrollment.CancelledAt = DateTime.UtcNow;
            enrollment.CancellationReason = model.CancellationReason;

           await cohortEnrollmentRepository.UpdateAsync(enrollment);

            await unitOfWork.SaveChangesAsync();

            return Result<CohortEnrollmentResponse>.Success(
                mapper.Map<CohortEnrollmentResponse>(enrollment),
                "Enrollment cancelled successfully");
        }

        public async Task<Result<IEnumerable<AllCohortEnrollmentResponse>>> GetAllEnrollmentsAsync()
        {
            var enrollments =
                await cohortEnrollmentRepository.GetAllEnrollmentsAsync();

            if(enrollments is not null)
            {
                return Result<IEnumerable<AllCohortEnrollmentResponse>>.Success(
               enrollments,
               "All enrollments fetched successfully");
            }

            return Result<IEnumerable<AllCohortEnrollmentResponse>>.Failure(
               "No enrollments to show",400);

        }


        public async Task<Result<AdminCohortEnrollmentDetailsResponse>>
      GetEnrollmentByIdForAdmin(Guid enrollmentId)
        {
            var enrollment =
                await cohortEnrollmentRepository.GetEnrollmentDetailsByIdAsync(enrollmentId);

            if (enrollment == null)
            {
                return Result<AdminCohortEnrollmentDetailsResponse>.Failure(
                    "Enrollment not found",400);
            }

            return Result<AdminCohortEnrollmentDetailsResponse>.Success(
                enrollment,
                "Enrollment details fetched successfully",200);
        }
    }
}