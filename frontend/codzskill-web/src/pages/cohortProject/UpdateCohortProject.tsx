
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
  getCohortProjectById,
  updateCohortProject,
} from "../../shared/services/cohortProjectService";

import type { CohortProjectUpdateRequest } from "../../shared/types";

const UpdateCohortProject = () => {
  const { id } = useParams();
  
 
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CohortProjectUpdateRequest>();

  const fetchProject = async () => {
    if (!id) return;

    const response = await getCohortProjectById(id);
     console.log("Project API Response:", response);
    if (response.isSuccess) {
      reset({
        id: response.data.id,
        title: response.data.title,
        description: response.data.description,
        technologies: response.data.technologies,
      });
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const onSubmit = async (model: CohortProjectUpdateRequest) => {
    const request: CohortProjectUpdateRequest = {
      ...model,
      title: model.title.trim(),
      description: model.description.trim(),
      technologies: (model.technologies ?? ""),
    };

    const response = await updateCohortProject(request);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchProject();
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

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
              Update Cohort Project
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Update project details and technologies.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <input type="hidden" {...register("id")} />

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Project Title
              </label>
              <input
                {...register("title", {
                  required: "Title is required",
                  minLength: {
                    value: 3,
                    message: "Title must contain at least 3 characters",
                  },
                })}
                className={inputClass}
                placeholder="Enter project title"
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
                className={`${inputClass} resize-y`}
                placeholder="Enter project description"
              />
              {errors.description && (
                <p className={errorClass}>{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Technologies
              </label>
              <input
                {...register("technologies", {
                  required: "Technologies are required",
                })}
                className={inputClass}
                placeholder="ASP.NET Core, React, SQL Server"
              />
              {errors.technologies && (
                <p className={errorClass}>{errors.technologies.message}</p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isSubmitting ? "Updating..." : "Update Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCohortProject;
