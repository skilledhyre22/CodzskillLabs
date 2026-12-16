using AutoMapper;
using CodzSkillLabs.Application.DTOs.Syallabus;
using CodzSkillLabs.Application.Features.CohortSyllabus.Queries;
using CodzSkillLabs.Application.Interfaces.IPdfService;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Utility;
using MediatR;

namespace CodzSkillLabs.Application.Features.CohortSyllabus.Handlers;

public class DownloadSyallabusHandler(
    ICohortRepository cohortRepository,
    ICourseRepository courseRepository,
    ISyallabusRepository syllabusRepository,
    IPdfService pdfService,
    IMapper mapper
) : IRequestHandler<DownloadSyallabusQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(
        DownloadSyallabusQuery request,
        CancellationToken cancellationToken)
    {
        var cohort = await cohortRepository.GetByIdAsync(request.cohortId);

        if (cohort is null)
            return Result<byte[]>.Failure("Cohort not found", 404);

        var syllabusEntity = await syllabusRepository.GetByCohortIdAsync(
            request.cohortId);

        if (syllabusEntity is null)
            return Result<byte[]>.Failure("Syllabus not found", 404);

        var course = await courseRepository.GetCourseById(cohort.CourseId);

        if (course is null)
            return Result<byte[]>.Failure("Course not found", 404);

        var syllabus = mapper.Map<SyllabusResponse>(syllabusEntity);

        var pdf = pdfService.GenerateCurriculumPdf(
            syllabus,
            course.Title,
            cohort.Name
        );

        return Result<byte[]>.Success(
            pdf,
            "Curriculum generated successfully"
        );
    }
}