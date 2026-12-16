
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import type {
  AssignTrainerToCohortRequest,
  CohortResponse,
  TrainerResponse,
} from "../../shared/types";

import { getAllCohorts, assignTrainerToCohort } from "../../shared/services/cohortService";
import { getAllTrainers } from "../../shared/services/trainerService";

const AssignTrainerToCohort = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [trainers, setTrainers] = useState<TrainerResponse[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AssignTrainerToCohortRequest>();

  const selectedTrainerId = watch("trainerId");

  const selectedTrainer = trainers.find(
    (trainer) => trainer.id === selectedTrainerId
  );

  const fetchAllCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const fetchAllTrainers = async () => {
    const response = await getAllTrainers();

    if (response.isSuccess) {
      setTrainers(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const submit = async (model: AssignTrainerToCohortRequest) => {
    const response = await assignTrainerToCohort(model);

    if (response.isSuccess) {
      toast.success(response.message);
      reset();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchAllCohorts();
      await fetchAllTrainers();
    };

    fetchData();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Assign Trainer to Cohort
        </h2>

        <form onSubmit={handleSubmit(submit)} className="space-y-5">

          {/* Cohort Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Cohort
            </label>

            <select
              {...register("cohortId", { required: "Please select a cohort" })}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Cohort</option>

              {cohorts.map((cohort) => (
                <option key={cohort.id} value={cohort.id}>
                  {cohort.name}
                </option>
              ))}
            </select>

            {errors.cohortId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.cohortId.message}
              </p>
            )}
          </div>

          {/* Trainer Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Trainer
            </label>

            <select
              {...register("trainerId", { required: "Please select a trainer" })}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Trainer</option>

              {trainers.map((trainer) => (
                <option key={trainer.id} value={trainer.id}>
                  {trainer.fullName}
                </option>
              ))}
            </select>

            {errors.trainerId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.trainerId.message}
              </p>
            )}
          </div>

          {/* Selected Trainer Details */}
          {selectedTrainer && (
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50 space-y-3">
              <h3 className="text-lg font-semibold text-gray-800">
                Selected Trainer Details
              </h3>

              <p><strong>Name:</strong> {selectedTrainer.fullName}</p>
              <p><strong>Email:</strong> {selectedTrainer.email}</p>
              <p><strong>Primary Skill:</strong> {selectedTrainer.primarySkill}</p>
              <p>
                <strong>Experience:</strong>{" "}
                {selectedTrainer.yearsOfExperience} Years
              </p>
              <p>
                <strong>Designation:</strong>{" "}
                {selectedTrainer.designation || "N/A"}
              </p>
              <p><strong>Bio:</strong> {selectedTrainer.bio || "N/A"}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg disabled:opacity-50"
          >
            {isSubmitting ? "Assigning..." : "Assign Trainer"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AssignTrainerToCohort;
