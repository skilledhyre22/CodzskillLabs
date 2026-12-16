
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import type { CohortFaqUpdateRequest } from "../../shared/types";
import {
  getCohortFaqById,
  updateCohortFaq,
} from "../../shared/services/cohortFaqService";

const UpdateCohortFaq = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CohortFaqUpdateRequest>();

  const fetchFaq = async () => {
    if (!id) return;

    const response = await getCohortFaqById(id);

    if (response.isSuccess) {
      reset({
        id: response.data.id,
        question: response.data.question,
        answer: response.data.answer,
      });
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    fetchFaq();
  }, [id]);

  const submit = async (model: CohortFaqUpdateRequest) => {
    const response = await updateCohortFaq(model);

    if (response.isSuccess) {
      toast.success(response.message);
      navigate(-1);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-8">

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-800">
            Update Cohort FAQ
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Edit the question and its answer.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-5">
          <input type="hidden" {...register("id")} />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Question
            </label>

            <input
              {...register("question", {
                required: "Question is required",
              })}
              placeholder="Enter FAQ question"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.question && (
              <p className="text-red-500 text-sm mt-1">
                {errors.question.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Answer
            </label>

            <textarea
              {...register("answer", {
                required: "Answer is required",
              })}
              rows={6}
              placeholder="Enter FAQ answer"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />

            {errors.answer && (
              <p className="text-red-500 text-sm mt-1">
                {errors.answer.message}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {isSubmitting ? "Updating..." : "Update FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCohortFaq;
