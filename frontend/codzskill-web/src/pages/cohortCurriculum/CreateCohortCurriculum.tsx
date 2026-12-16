
import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import type {
  CohortCurriculumRequest,
  CohortResponse,
} from "../../shared/types";
import { addCohortCurriculum } from "../../shared/services/cohortCurriculumService";
import { getAllCohorts } from "../../shared/services/cohortService";
import { toast } from "react-toastify";

interface CurriculumFormData {
  cohortId: string;
  curriculums: {
    title: string;
    description: string;
    weekNumber: string;
  }[];
}

const CreateCohortCurriculum = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CurriculumFormData>({
    defaultValues: {
      cohortId: "",
      curriculums: [
        { title: "", description: "", weekNumber: "" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "curriculums",
  });

  const getCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

  const submit = async (model: CurriculumFormData) => {
    for (let i = 0; i < model.curriculums.length; i++) {
      const curriculum = model.curriculums[i];

      const request: CohortCurriculumRequest = {
        cohortId: model.cohortId,
        title: curriculum.title.trim(),
        description: curriculum.description.trim(),
        weekNumber: curriculum.weekNumber.trim(),
      };

      console.log("Request Payload:", request);

      const response = await addCohortCurriculum(request);

      if (!response.isSuccess) {
        toast.error(
          `Entry ${i + 1} failed: ${
            response.problemDetails?.title || response.message
          }`
        );
        return;
      }
    }

    toast.success("All curriculum records created successfully!");

    reset({
      cohortId: "",
      curriculums: [
        { title: "", description: "", weekNumber: "" },
      ],
    });
  };

  useEffect(() => {
    getCohorts();
  }, []);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  const errorClass = "mt-1 text-xs font-medium text-red-500";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-7">
          <p className="text-sm font-semibold text-indigo-600">
            COHORT MANAGEMENT
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Create Cohort Curriculum
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Add multiple weekly learning modules in one submission.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Select Cohort
            </label>

            <select
              {...register("cohortId", {
                required: "Please select a cohort",
              })}
              className={inputClass}
            >
              <option value="">Choose Cohort</option>
              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>

            {errors.cohortId && (
              <p className={errorClass}>{errors.cohortId.message}</p>
            )}
          </div>

          <div className="space-y-5">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Curriculum Entry {index + 1}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Add weekly learning details
                    </p>
                  </div>

                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Curriculum Title
                    </label>
                    <input
                      {...register(`curriculums.${index}.title`, {
                        required: "Title is required",
                        minLength: {
                          value: 3,
                          message: "Title must contain at least 3 characters",
                        },
                      })}
                      placeholder="e.g. ASP.NET Core Web API"
                      className={inputClass}
                    />
                    {errors.curriculums?.[index]?.title && (
                      <p className={errorClass}>
                        {errors.curriculums[index]?.title?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      {...register(`curriculums.${index}.description`, {
                        required: "Description is required",
                        minLength: {
                          value: 5,
                          message: "Description must contain at least 5 characters",
                        },
                      })}
                      placeholder="Enter curriculum topics and details..."
                      className={`${inputClass} resize-y`}
                    />
                    {errors.curriculums?.[index]?.description && (
                      <p className={errorClass}>
                        {errors.curriculums[index]?.description?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Week Number / Range
                    </label>
                    <input
                      type="text"
                      {...register(`curriculums.${index}.weekNumber`, {
                        required: "Week range is required",
                        pattern: {
    value: /^\d+\s*[-–]\s*\d+$|^\d+$/,
    message: "Enter a valid week range, e.g. 1-3 or 1–3"
},
                      })}
                      placeholder="e.g. 1-3"
                      className={inputClass}
                    />
                    {errors.curriculums?.[index]?.weekNumber && (
                      <p className={errorClass}>
                        {errors.curriculums[index]?.weekNumber?.message}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-slate-500">
                      Enter a single week or range, e.g. 1-3, 4-6, 7-9.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              append({ title: "", description: "", weekNumber: "" })
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50 py-4 text-sm font-semibold text-indigo-700 transition hover:border-indigo-500 hover:bg-indigo-100"
          >
            <span className="text-xl">+</span>
            Add Another Curriculum
          </button>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting
                ? "Saving Curriculum..."
                : `Save All Curriculum (${fields.length})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCohortCurriculum;
