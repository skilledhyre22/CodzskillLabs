using AutoMapper;
using CodzSkillLabs.Application.DTOs.CohortFaq;
using CodzSkillLabs.Application.Interfaces.IRepository;
using CodzSkillLabs.Application.Interfaces.IService;
using CodzSkillLabs.Application.Interfaces.IUnitOfWork;
using CodzSkillLabs.Application.Utility;
using CodzSkillLabs.Domain.Entitites;

namespace CodzSkillLabs.Application.Services
{
    public class CohortFaqService(
        ICohortFaqRepository cohortFaqRepository,
        ICohortRepository cohortRepository,
        IMapper mapper,
        IUnitOfWork unitOfWork) : ICohortFaqService
    {
        public async Task<Result<CohortFAQResponse>> AddCohortFAQ(CohortFAQRequest model)
        {
            var cohort = await cohortRepository.GetByIdAsync(model.CohortId);

            if (cohort is null)
            {
                return Result<CohortFAQResponse>.Failure("Cohort Does Not Exist", 404);
            }

            var faq = mapper.Map<CohortFAQ>(model);
            faq.CohortId = cohort.Id;

            await cohortFaqRepository.AddAsync(faq);

            var response = mapper.Map<CohortFAQResponse>(faq);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<CohortFAQResponse>.Success(
                    response, "Cohort FAQ Created Successfully", 201);
            }

            return Result<CohortFAQResponse>.Failure(
                "There is a problem in saving Cohort FAQ", 400);
        }

        public async Task<Result<CohortFAQResponse>> DeleteCohortFAQById(Guid id)
        {
            var faq = await cohortFaqRepository.GetByIdAsync(id);

            if (faq is null)
            {
                return Result<CohortFAQResponse>.Failure(
                    "Cohort FAQ Not Found", 404);
            }

            var response = mapper.Map<CohortFAQResponse>(faq);

            await cohortFaqRepository.DeleteAsync(faq);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<CohortFAQResponse>.Success(
                    response, "Cohort FAQ Deleted Successfully");
            }

            return Result<CohortFAQResponse>.Failure(
                "There is a problem in deleting Cohort FAQ", 400);
        }

        public async Task<Result<CohortFAQResponse>> GetCohortFAQById(Guid id)
        {
            var faq = await cohortFaqRepository.GetByIdAsync(id);

            if (faq is null)
            {
                return Result<CohortFAQResponse>.Failure(
                    "Cohort FAQ Not Found", 404);
            }

            var response = mapper.Map<CohortFAQResponse>(faq);

            return Result<CohortFAQResponse>.Success(
                response, "Cohort FAQ Retrieved Successfully");
        }

        public async Task<Result<IEnumerable<CohortFAQResponse>>> GetCohortFAQs()
        {
            var faqs = await cohortFaqRepository.GetAllAsync();

            if (faqs is null || !faqs.Any())
            {
                return Result<IEnumerable<CohortFAQResponse>>.Failure(
                    "No Cohort FAQs Found", 404);
            }

            var response = mapper.Map<IEnumerable<CohortFAQResponse>>(faqs);

            return Result<IEnumerable<CohortFAQResponse>>.Success(
                response, "Cohort FAQs Retrieved Successfully");
        }

        public async Task<Result<CohortFAQResponse>> UpdateCohortFAQ(
            UpdateCohortFAQRequest model)
        {
            var faq = await cohortFaqRepository.GetByIdAsync(model.Id);

            if (faq is null)
            {
                return Result<CohortFAQResponse>.Failure(
                    "Cohort FAQ Not Found", 404);
            }

            mapper.Map(model, faq);

            await cohortFaqRepository.UpdateAsync(faq);

            var response = mapper.Map<CohortFAQResponse>(faq);

            var returnValue = await unitOfWork.SaveChangesAsync();

            if (returnValue > 0)
            {
                return Result<CohortFAQResponse>.Success(
                    response, "Cohort FAQ Updated Successfully");
            }

            return Result<CohortFAQResponse>.Failure(
                "There is a problem in updating Cohort FAQ", 400);
        }
    }
}