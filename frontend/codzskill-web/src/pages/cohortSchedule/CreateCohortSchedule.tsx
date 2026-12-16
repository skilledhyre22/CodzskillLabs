
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import type {
  CohortResponse,
  CohortScheduleRequest,
} from "../../shared/types";
import { getAllCohorts } from "../../shared/services/cohortService";
import { toast } from "react-toastify";
import { addCohortSchdedule } from "../../shared/services/cohortScheduleService";

interface ScheduleFormData {
  cohortId: string;
  schedules: {
    day: string;
    title: string;
    startTime: string;
    endTime: string;
  }[];
}

const CreateCohortSchedule = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ScheduleFormData>({
    defaultValues: {
      cohortId: "",
      schedules: [
        { day: "", title: "", startTime: "", endTime: "" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "schedules",
  });

  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);

  const getCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const submit = async (model: ScheduleFormData) => {
    for (const schedule of model.schedules) {
      const request: CohortScheduleRequest = {
        cohortId: model.cohortId,
        day: schedule.day,
        title: schedule.title,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
      };

      const response = await addCohortSchdedule(request);

      if (!response.isSuccess) {
        toast.error(response.problemDetails?.title);
        return;
      }
    }

    toast.success("All schedules created successfully!");

    reset({
      cohortId: "",
      schedules: [
        { day: "", title: "", startTime: "", endTime: "" },
      ],
    });
  };

  useEffect(() => {
    getCohorts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Cohort Management
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Create Cohort Schedule
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Add multiple weekly classes for your cohort.
          </p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Select Cohort
            </label>

            <select
              {...register("cohortId", {
                required: "Please select a cohort",
              })}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Choose Cohort</option>
              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>

            {errors.cohortId && (
              <p className="mt-1 text-sm text-red-500">
                {errors.cohortId.message}
              </p>
            )}
          </div>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Class {index + 1}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter class details and timing.
                  </p>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Day
                  </label>

                  <select
                    {...register(`schedules.${index}.day`, {
                      required: "Please select a day",
                    })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

                  {errors.schedules?.[index]?.day && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.schedules[index]?.day?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Class Title
                  </label>

                  <input
                    {...register(`schedules.${index}.title`, {
                      required: "Class title is required",
                    })}
                    placeholder="e.g. Live Architecture & Coding"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  {errors.schedules?.[index]?.title && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.schedules[index]?.title?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Time
                  </label>

                  <input
                    type="time"
                    {...register(`schedules.${index}.startTime`, {
                      required: "Start time is required",
                    })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  {errors.schedules?.[index]?.startTime && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.schedules[index]?.startTime?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Time
                  </label>

                  <input
                    type="time"
                    {...register(`schedules.${index}.endTime`, {
                      required: "End time is required",
                      validate: (value, formValues) => {
                        const startTime =
                          formValues.schedules[index]?.startTime;

                        return (
                          !startTime ||
                          value > startTime ||
                          "End time must be after start time"
                        );
                      },
                    })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  {errors.schedules?.[index]?.endTime && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.schedules[index]?.endTime?.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              append({
                day: "",
                title: "",
                startTime: "",
                endTime: "",
              })
            }
            className="w-full rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 py-4 font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            + Add Another Class
          </button>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Creating..." : "Create All Schedules"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCohortSchedule;
