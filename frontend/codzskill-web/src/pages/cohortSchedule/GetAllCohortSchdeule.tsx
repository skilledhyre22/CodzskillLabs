
import { useEffect, useState } from "react";
import type { CohortScheduleResponse } from "../../shared/types";
import { toast } from "react-toastify";
import {
  deleteCohortSchdedule,
  getAllCohortSchdedule,
} from "../../shared/services/cohortScheduleService";
import { useNavigate } from "react-router-dom";

const formatTime = (time: string) => {
  if (!time) return "-";

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const period = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${minutes} ${period}`;
};

const GetAllCohortSchedule = () => {
  const [schedules, setSchedules] = useState<CohortScheduleResponse[]>([]);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchSchedules = async () => {
    const response = await getAllCohortSchdedule();

    if (response.isSuccess) {
      setSchedules(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const DeleteCohortSchedule = async (id: string) => {
    setDeletingId(id);

    const response = await deleteCohortSchdedule(id);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchSchedules();
    } else {
      toast.error(response.problemDetails?.title);
    }

    setDeletingId(null);
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Cohort Management
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Cohort Schedules
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage weekly classes, timings and sessions.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                All Class Schedules
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {schedules.length} schedule(s) available
              </p>
            </div>

            <button
              onClick={() => navigate("/create-cohort-schedule")}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Add Schedule
            </button>
          </div>

          {schedules.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <h3 className="text-lg font-semibold text-slate-700">
                No Cohort Schedules Found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Create your first schedule to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">S.No</th>
                    <th className="px-6 py-4">Day</th>
                    <th className="px-6 py-4">Class Title</th>
                    <th className="px-6 py-4">Start Time</th>
                    <th className="px-6 py-4">End Time</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {schedules.map((schedule, index) => (
                    <tr
                      key={schedule.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {schedule.day}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                        {schedule.title}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {formatTime(schedule.startTime)}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {formatTime(schedule.endTime)}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() =>
                              navigate(
                                "/update-cohort-schedule/" + schedule.id
                              )
                            }
                            className="font-semibold text-blue-600 hover:text-blue-800"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => DeleteCohortSchedule(schedule.id)}
                            disabled={deletingId === schedule.id}
                            className="font-semibold text-red-600 hover:text-red-800 disabled:opacity-50"
                          >
                            {deletingId === schedule.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetAllCohortSchedule;
