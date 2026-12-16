
import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import type {
  CohortProjectRequest,
  CohortResponse,
} from "../../shared/types";
import { getAllCohorts } from "../../shared/services/cohortService";
import { addCohortProject } from "../../shared/services/cohortProjectService";
import { toast } from "react-toastify";

interface ProjectFormData {
  cohortId: string;
  projects: {
    title: string;
    description: string;
    technologies: string;
  }[];
}

const CreateCohortProject = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    defaultValues: {
      cohortId: "",
      projects: [{ title: "", description: "", technologies: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "projects",
  });

  const getCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title || response.message);
    }
  };

  const submit = async (model: ProjectFormData) => {
    for (let i = 0; i < model.projects.length; i++) {
      const project = model.projects[i];

      const request: CohortProjectRequest = {
        cohortId: model.cohortId,
        title: project.title.trim(),
        description: project.description.trim(),
        technologies: project.technologies.trim(),
      };

      console.log("Project Payload:", request);

      const response = await addCohortProject(request);

      if (!response.isSuccess) {
        toast.error(
          `Project ${i + 1} failed: ${
            response.problemDetails?.title || response.message
          }`
        );
        return;
      }
    }

    toast.success("All cohort projects created successfully!");

    reset({
      cohortId: "",
      projects: [{ title: "", description: "", technologies: "" }],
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
            Create Cohort Projects
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Add multiple practical projects for a single cohort.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">

          {/* Cohort Selection */}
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

          {/* Project Entries */}
          <div className="space-y-5">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Project {index + 1}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Add project information and technologies.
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

                  {/* Title */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Project Title
                    </label>
                    <input
                      {...register(`projects.${index}.title`, {
                        required: "Project title is required",
                        minLength: {
                          value: 3,
                          message: "Title must contain at least 3 characters",
                        },
                      })}
                      placeholder="e.g. Enterprise EdTech Marketplace"
                      className={inputClass}
                    />
                    {errors.projects?.[index]?.title && (
                      <p className={errorClass}>
                        {errors.projects[index]?.title?.message}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      {...register(`projects.${index}.description`, {
                        required: "Project description is required",
                        minLength: {
                          value: 5,
                          message: "Description must contain at least 5 characters",
                        },
                      })}
                      placeholder="Describe the project..."
                      className={`${inputClass} resize-y`}
                    />
                    {errors.projects?.[index]?.description && (
                      <p className={errorClass}>
                        {errors.projects[index]?.description?.message}
                      </p>
                    )}
                  </div>

                  {/* Technologies */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Technologies
                    </label>
                    <input
                      {...register(`projects.${index}.technologies`, {
                        required: "Technologies are required",
                      })}
                      placeholder="ASP.NET Core, React, SQL Server"
                      className={inputClass}
                    />
                    {errors.projects?.[index]?.technologies && (
                      <p className={errorClass}>
                        {errors.projects[index]?.technologies?.message}
                      </p>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Add Another Project */}
          <button
            type="button"
            onClick={() =>
              append({
                title: "",
                description: "",
                technologies: "",
              })
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50 py-4 text-sm font-semibold text-indigo-700 transition hover:border-indigo-500 hover:bg-indigo-100"
          >
            <span className="text-xl">+</span>
            Add Another Project
          </button>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting
                ? "Saving Projects..."
                : `Save All Projects (${fields.length})`}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateCohortProject;
