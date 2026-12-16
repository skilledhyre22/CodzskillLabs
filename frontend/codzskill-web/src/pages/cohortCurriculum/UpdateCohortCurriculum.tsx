
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import {
  getCohortCurriculumbyId,
  updateCohortCurriculum,
} from "../../shared/services/cohortCurriculumService";

import type { CohortCurriculumUpdateRequest } from "../../shared/types";

const UpdateCohortCurriculum = () => {
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CohortCurriculumUpdateRequest>();

  const fetchById = async () => {
    if (!id) return;

    const response = await getCohortCurriculumbyId(id);

    if (response.isSuccess) {
      reset({
        id: response.data.id,
        title: response.data.title,
        description: response.data.description,
        weekNumber: response.data.weekNumber,
      });
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

  const submit = async (model: CohortCurriculumUpdateRequest) => {
    const request: CohortCurriculumUpdateRequest = {
      ...model,
      title: model.title.trim(),
      description: model.description.trim(),
      weekNumber: model.weekNumber.trim(),
    };

    const response = await updateCohortCurriculum(request);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchById();
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

  useEffect(() => {
    fetchById();
  }, [id]);

  const inputClass =
    "w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  const errorClass = "mt-1 text-xs font-medium text-red-500";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

          <div className="mb-7">
            <p className="text-sm font-semibold text-blue-600">
              COHORT MANAGEMENT
            </p>
            <h2 className="mt-2 text-xl font-bold text-gray-800 sm:text-2xl">
              Update Cohort Curriculum
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Update curriculum topics and their corresponding week range.
            </p>
          </div>

          <form onSubmit={handleSubmit(submit)} className="space-y-6">
            <input type="hidden" {...register("id")} />

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Curriculum Title
              </label>
              <input
                {...register("title", {
                  required: "Title is required",
                  minLength: {
                    value: 3,
                    message: "Title must contain at least 3 characters",
                  },
                })}
                placeholder="e.g. ASP.NET Core Web API"
                className={inputClass}
              />
              {errors.title && (
                <p className={errorClass}>{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Description
              </label>
              <textarea
                {...register("description", {
                  required: "Description is required",
                  minLength: {
                    value: 5,
                    message: "Description must contain at least 5 characters",
                  },
                })}
                rows={5}
                placeholder="Enter curriculum topics and details..."
                className={`${inputClass} resize-y`}
              />
              {errors.description && (
                <p className={errorClass}>{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Week Number / Range
              </label>
              <input
                type="text"
                {...register("weekNumber", {
                  required: "Week range is required",
                  pattern: {
    value: /^\d+\s*[-–]\s*\d+$|^\d+$/,
    message: "Enter a valid week range, e.g. 1-3 or 1–3"
},
                })}
                placeholder="e.g. 1-3"
                className={inputClass}
              />
              {errors.weekNumber && (
                <p className={errorClass}>{errors.weekNumber.message}</p>
              )}
              <p className="mt-2 text-xs text-gray-500">
                Enter a single week or range, e.g. 1-3, 4-6, 7-9.
              </p>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Updating..." : "Update Curriculum"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCohortCurriculum;
