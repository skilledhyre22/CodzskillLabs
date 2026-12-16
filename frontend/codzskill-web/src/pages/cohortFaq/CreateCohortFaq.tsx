
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import type { CohortFaqRequest, CohortResponse } from "../../shared/types";
import { getAllCohorts } from "../../shared/services/cohortService";
import { addCohortFaq } from "../../shared/services/cohortFaqService";
import { toast } from "react-toastify";
import { useState } from "react";

interface FaqFormData {
  cohortId: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

const CreateCohortFaq = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FaqFormData>({
    defaultValues: {
      cohortId: "",
      faqs: [{ question: "", answer: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "faqs",
  });

  const fetchAllCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const submit = async (model: FaqFormData) => {
    for (const faq of model.faqs) {
      const request: CohortFaqRequest = {
        cohortId: model.cohortId,
        question: faq.question,
        answer: faq.answer,
      };

      const response = await addCohortFaq(request);

      if (!response.isSuccess) {
        toast.error(response.problemDetails?.title || "Failed to create FAQ");
        return;
      }
    }

    toast.success("All FAQs created successfully!");

    reset({
      cohortId: "",
      faqs: [{ question: "", answer: "" }],
    });
  };

  useEffect(() => {
    fetchAllCohorts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-8">

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-800">
            Create Cohort FAQs
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Add multiple frequently asked questions for your cohort.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Cohort
            </label>

            <select
              {...register("cohortId", {
                required: "Please select a cohort",
              })}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Cohort</option>

              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>

            {errors.cohortId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.cohortId.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <h3 className="font-bold text-gray-800">
              FAQ Questions ({fields.length})
            </h3>

            <button
              type="button"
              onClick={() => append({ question: "", answer: "" })}
              className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm font-semibold"
            >
              + Add FAQ
            </button>
          </div>

          <div className="space-y-5">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="border border-gray-200 rounded-xl p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-800">
                    FAQ #{index + 1}
                  </h4>

                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question
                  </label>

                  <input
                    {...register(`faqs.${index}.question`, {
                      required: "Question is required",
                    })}
                    placeholder="Enter FAQ question"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  {errors.faqs?.[index]?.question && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.faqs[index]?.question?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Answer
                  </label>

                  <textarea
                    {...register(`faqs.${index}.answer`, {
                      required: "Answer is required",
                    })}
                    rows={4}
                    placeholder="Enter FAQ answer"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                  />

                  {errors.faqs?.[index]?.answer && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.faqs[index]?.answer?.message}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3 border-t">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {isSubmitting ? "Creating FAQs..." : "Create All FAQs"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateCohortFaq;
