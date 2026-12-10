
import { useEffect, useState } from "react";
import type { TrainerResponse } from "../../shared/types";
import { getMyProfile } from "../../shared/services/trainerService";
import { toast } from "react-toastify";
import dummy from "../../assets/dummy.png";
import { AppModule } from "../../shared/enums/Enums";
import {
  addFile,
  deleteFile,
  updateFile
} from "../../shared/services/appFileService";

const GetTrainerProfile = () => {
  const [trainer, SetTrainer] = useState<TrainerResponse>();

  const fetchMyProfile = async () => {
    const response = await getMyProfile();

    if (response.isSuccess) {
      SetTrainer(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const fileAdd = async (file: File, entityId: string, appModule: AppModule) => {
    const response = await addFile(file, entityId, appModule);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchMyProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const fileUpdate = async (file: File, entityId: string, appModule: AppModule) => {
    const response = await updateFile(file, entityId, appModule);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchMyProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const fileDelete = async (entityId: string, appModule: AppModule) => {
    const response = await deleteFile(entityId, appModule);

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchMyProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    fetchMyProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">

      <div className="max-w-2xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Profile
          </h1>
          <p className="text-gray-500 mt-2">
            View and manage your trainer profile.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">

          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

          <div className="px-6 pb-8">

            <div className="flex flex-col items-center -mt-16">

              <img
                src={trainer?.filePath || dummy}
                alt="Trainer Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
              />

              <h2 className="text-2xl font-bold text-gray-800 mt-4">
                {trainer?.fullName}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Trainer
              </p>

            </div>

            <div className="mt-8 border-t border-gray-200 pt-6">

              <h3 className="text-lg font-semibold text-gray-800 mb-5">
                Profile Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {trainer?.fullName}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-semibold text-gray-800 mt-1 break-all">
                    {trainer?.email}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Primary Skill</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {trainer?.primarySkill}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Experience</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {trainer?.yearsOfExperience} Years
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-8 border-t border-gray-200 pt-6">

              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Manage Profile Photo
              </h3>

              <div className="flex flex-wrap gap-3">

                <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition">
                  Add Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file && trainer) {
                        fileAdd(file, trainer.id, AppModule.Trainer);
                      }

                      e.target.value = "";
                    }}
                  />
                </label>

                <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition">
                  Update Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file && trainer) {
                        fileUpdate(file, trainer.id, AppModule.Trainer);
                      }

                      e.target.value = "";
                    }}
                  />
                </label>

                {trainer?.filePath && (
                  <button
                    onClick={() =>
                      fileDelete(trainer.id, AppModule.Trainer)
                    }
                    className="bg-red-50 hover:bg-red-100 text-red-600 px-5 py-2.5 rounded-lg font-medium transition"
                  >
                    Delete Photo
                  </button>
                )}

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default GetTrainerProfile;
