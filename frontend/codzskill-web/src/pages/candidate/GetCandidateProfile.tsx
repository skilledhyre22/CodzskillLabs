
import { useEffect, useState } from "react";
import type { CandidateResponse } from "../../shared/types";
import { candidateProfile } from "../../shared/services/candidateService";
import { toast } from "react-toastify";
import dummy from "../../assets/dummy.png";
import { AppModule } from "../../shared/enums/Enums";
import {
  addFile,
  deleteFile,
  updateFile,
} from "../../shared/services/appFileService";

const GetCandidateProfile = () => {
  const [candidate, setCandidate] = useState<CandidateResponse>();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const fetchProfile = async () => {
    setLoading(true);

    const response = await candidateProfile();

    if (response.isSuccess) {
      setCandidate(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }

    setLoading(false);
  };

  const fileAdd = async (file: File) => {
    if (!candidate) return;

    setUploading(true);

    const response = await addFile(
      file,
      candidate.id,
      AppModule.Candidate
    );

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }

    setUploading(false);
  };

  const fileUpdate = async (file: File) => {
    if (!candidate) return;

    setUploading(true);

    const response = await updateFile(
      file,
      candidate.id,
      AppModule.Candidate
    );

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }

    setUploading(false);
  };

  const fileDelete = async () => {
    if (!candidate) return;

    const response = await deleteFile(
      candidate.id,
      AppModule.Candidate
    );

    if (response.isSuccess) {
      toast.success(response.message);
      await fetchProfile();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading && !candidate) {
    return (
      <div className="flex justify-center py-20 text-gray-500">
        Loading profile...
      </div>
    );
  }

  if (!candidate) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Account Settings
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            My Profile
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your personal information and profile picture.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="h-32 bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600" />

          <div className="px-6 pb-8 md:px-10">

            {/* Profile Image */}
            <div className="-mt-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex items-end gap-5">
                <img
                  src={candidate.filePath || dummy}
                  alt="Candidate Profile"
                  className="h-32 w-32 rounded-2xl border-4 border-white bg-white object-cover shadow-md"
                />

                <div className="pb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {candidate.fullName}
                  </h2>

                  <p className="text-sm text-slate-500">
                    Candidate Account
                  </p>
                </div>
              </div>

            </div>

          
{/* Photo Upload / Update / Delete */}
<div className="mt-6 flex flex-wrap items-center gap-3">

  <input
    type="file"
    accept="image/*"
    id="candidatePhoto"
    disabled={uploading}
    onChange={(e) => {
      const file = e.target.files?.[0];

      if (file) setSelectedFile(file);

      e.target.value = "";
    }}
    className="block w-full max-w-xs text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-200 file:px-4 file:py-2 file:font-semibold file:text-slate-700 hover:file:bg-slate-300"
  />

  {!candidate.filePath ? (
    <button
      onClick={() => selectedFile && fileAdd(selectedFile)}
      disabled={!selectedFile || uploading}
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
    >
      Upload Photo
    </button>
  ) : (
    <>
      <button
        onClick={() => selectedFile && fileUpdate(selectedFile)}
        disabled={!selectedFile || uploading}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        Update Photo
      </button>

      <button
        onClick={fileDelete}
        disabled={uploading}
        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
      >
        Delete Photo
      </button>
    </>
  )}

  {uploading && (
    <span className="text-sm text-blue-600">
      Processing...
    </span>
  )}

</div>

            {/* Personal Information */}
            <div className="mt-10 border-t border-slate-100 pt-8">

              <h3 className="mb-5 text-lg font-bold text-slate-900">
                Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Full Name
                  </p>

                  <p className="mt-2 font-semibold text-slate-800">
                    {candidate.fullName}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Email Address
                  </p>

                  <p className="mt-2 break-all font-semibold text-slate-800">
                    {candidate.email}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Joined On
                  </p>

                  <p className="mt-2 font-semibold text-slate-800">
                    {new Date(candidate.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Account Type
                  </p>

                  <p className="mt-2 font-semibold text-slate-800">
                    Candidate
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default GetCandidateProfile;
