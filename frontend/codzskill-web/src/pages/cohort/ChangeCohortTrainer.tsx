
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type {
  CohortResponse,
  ChangeCohortTrainerRequest,
  AssignTrainerResponse,
  TrainerResponse,
} from "../../shared/types";
import {
  getAllCohorts,
  changeCohortTrainer,
} from "../../shared/services/cohortService";
import { getAllTrainers } from "../../shared/services/trainerService";

const ChangeCohortTrainer = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [trainers, setTrainers] = useState<TrainerResponse[]>([]);
  const [updatedTrainer, setUpdatedTrainer] = useState<AssignTrainerResponse | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangeCohortTrainerRequest>();

  useEffect(() => {
    const fetchData = async () => {
      const [cohortResponse, trainerResponse] = await Promise.all([
        getAllCohorts(),
        getAllTrainers(),
      ]);

      if (cohortResponse.isSuccess) setCohorts(cohortResponse.data);
      if (trainerResponse.isSuccess) setTrainers(trainerResponse.data);
    };

    fetchData();
  }, []);

  const submit = async (model: ChangeCohortTrainerRequest) => {
    const response = await changeCohortTrainer(model);

    if (response.isSuccess) {
      setUpdatedTrainer(response.data);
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
          Change Cohort Trainer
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

          <div>
            <label className="block text-sm font-medium mb-2">Select New Trainer</label>
            <select
              {...register("trainerId", { required: "Please select a trainer" })}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option value="">Select Trainer</option>
              {trainers.map((trainer) => (
                <option key={trainer.id} value={trainer.id}>
                  {trainer.fullName}
                </option>
              ))}
            </select>
            {errors.trainerId && <p className="text-red-500 text-sm mt-1">{errors.trainerId.message}</p>}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {isSubmitting ? "Changing..." : "Change Trainer"}
            </button>
          </div>
        </form>

        {updatedTrainer && (
          <div className="mt-6 border rounded-lg p-4">
            <h3 className="font-semibold mb-2">Trainer Changed Successfully</h3>
            <p>Cohort: {updatedTrainer.cohortName}</p>
            <p>New Trainer: {updatedTrainer.trainerName}</p>
            <p>Email: {updatedTrainer.trainerEmail}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChangeCohortTrainer;
