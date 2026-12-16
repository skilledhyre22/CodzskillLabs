
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type { CohortResponse, AssignTrainerResponse } from "../../shared/types";
import {
  getAllCohorts,
  removeTrainerFromCohort,
} from "../../shared/services/cohortService";

interface RemoveTrainerRequest {
  cohortId: string;
}

const RemoveTrainerFromCohort = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [removedTrainer, setRemovedTrainer] = useState<AssignTrainerResponse | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RemoveTrainerRequest>();

  useEffect(() => {
    const fetchCohorts = async () => {
      const response = await getAllCohorts();

      if (response.isSuccess) {
        setCohorts(response.data);
      } else {
        toast.error(response.problemDetails?.title);
      }
    };

    fetchCohorts();
  }, []);

  const submit = async (model: RemoveTrainerRequest) => {
    const response = await removeTrainerFromCohort(model.cohortId);

    if (response.isSuccess) {
      setRemovedTrainer(response.data);
      toast.success(response.message);
      reset();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-sm border p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Remove Trainer from Cohort
        </h2>

        <form onSubmit={handleSubmit(submit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Select Cohort</label>
            <select
              {...register("cohortId", { required: "Please select a cohort" })}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option value="">Select Cohort</option>
              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>
            {errors.cohortId && <p className="text-red-500 text-sm mt-1">{errors.cohortId.message}</p>}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {isSubmitting ? "Removing..." : "Remove Trainer"}
            </button>
          </div>
        </form>

        {removedTrainer && (
          <div className="mt-6 border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Trainer Removed Successfully</h3>
            <p>Cohort: {removedTrainer.cohortName}</p>
            <p>Removed Trainer: {removedTrainer.trainerName}</p>
            <p>Email: {removedTrainer.trainerEmail}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoveTrainerFromCohort;
