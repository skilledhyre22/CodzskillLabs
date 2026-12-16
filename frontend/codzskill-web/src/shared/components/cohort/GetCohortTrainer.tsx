
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCohortTrainer } from "../../services/cohortService";
import type { CohortTrainerResponse } from "../../types";

interface GetCohortTrainerProps {
  cohortId?: string;
}

const GetCohortTrainer = ({
  cohortId: propCohortId,
}: GetCohortTrainerProps) => {
  const { cohortId: routeCohortId } = useParams<{
    cohortId: string;
  }>();

  // Admin: prop ID | Public UI: route ID
  const cohortId = propCohortId || routeCohortId;

  const [trainer, setTrainer] = useState<CohortTrainerResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      if (!cohortId) {
        setTrainer(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setTrainer(null);

      const response = await getCohortTrainer(cohortId);

      if (response.isSuccess) {
        setTrainer(response.data);
      }

      setLoading(false);
    };

    fetchTrainer();
  }, [cohortId]);

  if (loading) {
    return (
      <p className="p-6 text-center text-gray-500">
        Loading trainer...
      </p>
    );
  }

  if (!cohortId) {
    return (
      <div className="rounded-xl border bg-white p-6 text-center">
        <p className="text-gray-500">
          Please select a cohort.
        </p>
      </div>
    );
  }

  if (!trainer?.trainerId) {
    return (
      <div className="rounded-xl border bg-white p-6 text-center">
        <p className="text-gray-500">
          No trainer assigned to this cohort yet.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-gray-800">
        Trainer Details
      </h2>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <img
          src={trainer.filePath || "/images/dummy.png"}
          alt={trainer.trainerName || "Trainer"}
          className="h-28 w-28 rounded-xl border object-cover"
        />

        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900">
            {trainer.trainerName}
          </h3>

          <p className="mt-1 text-sm text-blue-600">
            {trainer.designation || "Trainer"}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Primary Skill</p>
              <p className="font-medium text-gray-800">
                {trainer.primarySkill || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Experience</p>
              <p className="font-medium text-gray-800">
                {trainer.yearsOfExperience != null
                  ? `${trainer.yearsOfExperience} Years`
                  : "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-800">
                {trainer.trainerEmail || "Not available"}
              </p>
            </div>
          </div>

          {trainer.bio && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-500">
                About Trainer
              </p>
              <p className="mt-1 text-sm leading-6 text-gray-700">
                {trainer.bio}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetCohortTrainer;
