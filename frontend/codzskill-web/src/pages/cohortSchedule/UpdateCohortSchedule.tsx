
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { CohortScheduleUpdateRequest } from "../../shared/types";
import {
  getCohortSchdeduleById,
  updateCohortSchdedule,
} from "../../shared/services/cohortScheduleService";
import { toast } from "react-toastify";

const UpdateCohortSchedule = () => {
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CohortScheduleUpdateRequest>();
const fetchById = async () => {
    if (!id) return;

    const response = await getCohortSchdeduleById(id);

    console.log("Full Response:", response);
    console.log("Schedule Data:", response.data);

    if (response.isSuccess) {
        reset({
            id: response.data.id,
            day: response.data.day ?? "",
            title: response.data.title ?? "",
            startTime: (response.data.startTime ?? "").substring(0, 5),
            endTime: (response.data.endTime ?? "").substring(0, 5),
        });
    } else {
        toast.error(response.problemDetails?.title || "Failed to fetch schedule");
    }
};

  const submit = async (model: CohortScheduleUpdateRequest) => {
    const response = await updateCohortSchdedule(model);
  console.log("Schedule API Response:", response.data);
    if (response.isSuccess) {
      toast.success(response.message);
      await fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    fetchById();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Cohort Management
          </span>

          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Update Cohort Schedule
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Update class details and weekly timings.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(submit)}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <input type="hidden" {...register("id")} />

          {/* Day */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Day
            </label>

            <select
              {...register("day", {
                required: "Please select a day",
              })}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Choose Day</option>

              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>

            {errors.day && (
              <p className="mt-1 text-sm text-red-500">
                {errors.day.message}
              </p>
            )}
          </div>

          {/* Class Title */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Class Title
            </label>

            <input
              {...register("title", {
                required: "Class title is required",
              })}
              placeholder="e.g. Live Architecture & Coding"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.title && (
              <p className="mt-1 text-sm text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Timing */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Start Time */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Start Time
              </label>

              <input
                type="time"
                {...register("startTime", {
                  required: "Start time is required",
                })}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              {errors.startTime && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.startTime.message}
                </p>
              )}
            </div>

            {/* End Time */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                End Time
              </label>

              <input
                type="time"
                {...register("endTime", {
                  required: "End time is required",
                  validate: (value, formValues) =>
                    value > formValues.startTime ||
                    "End time must be after start time",
                })}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              {errors.endTime && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.endTime.message}
                </p>
              )}
            </div>

          </div>

          {/* Submit */}
          <div className="flex justify-end border-t border-slate-100 pt-5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Updating..." : "Update Schedule"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default UpdateCohortSchedule;
