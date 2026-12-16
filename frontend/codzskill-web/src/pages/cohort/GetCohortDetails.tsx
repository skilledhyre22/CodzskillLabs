
import { useNavigate, useParams } from "react-router-dom";
import {
    getCohortById,
    toggleCohortVisibility,
    updateCohortStatus
} from "../../shared/services/cohortService";
import { useEffect, useRef, useState } from "react";
import type {
    CohortResponse,
    CohortUpdateStatus
} from "../../shared/types";
import { toast } from "react-toastify";
import { AppModule, CohortStatus } from "../../shared/enums/Enums";
import { getEnumKeyValue } from "../../shared/utilis/enumToArray";
import { getUserRole } from "../../shared/services/authService";
import {
    addFile,
    deleteFile,
    updateFile
} from "../../shared/services/appFileService";

const GetCohortDetails = () => {

    const [cohort, SetCohort] = useState<CohortResponse>();
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();
    const { id } = useParams();

    const fetchById = async () => {
        const response = await getCohortById(id as string);

        if (response.isSuccess) {
            SetCohort(response.data);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    // Update Cohort Status
    const updateStatus = async (id: string, status: CohortStatus) => {

        const model: CohortUpdateStatus = {
            id: id,
            status: status
        };

        const response = await updateCohortStatus(id, model);

        if (response.isSuccess) {
            toast.success(response.message);
            fetchById();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    // Toggle Public / Private
    const ToggleCohortPublic = async (id: string) => {

        const response = await toggleCohortVisibility(id);

        if (response.isSuccess) {
            toast.success(response.message);
            await fetchById();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    // Reset File Input
    const resetFileInput = () => {
        setSelectedFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Add File
    const fileAdd = async (
        file: File,
        entityId: string,
        appModule: AppModule
    ) => {
        const response = await addFile(file, entityId, appModule);

        if (response.isSuccess) {
            toast.success(response.message);
            resetFileInput();
            await fetchById();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    // Update File
    const fileUpdate = async (
        file: File,
        entityId: string,
        appModule: AppModule
    ) => {
        const response = await updateFile(file, entityId, appModule);

        if (response.isSuccess) {
            toast.success(response.message);
            resetFileInput();
            await fetchById();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    // Delete File
    const fileDelete = async (
        entityId: string,
        appModule: AppModule
    ) => {
        const response = await deleteFile(entityId, appModule);

        if (response.isSuccess) {
            toast.success(response.message);
            resetFileInput();
            await fetchById();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchById();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-3xl">

                <h1 className="mb-6 text-2xl font-bold text-gray-900">
                    Cohort Details
                </h1>

                {cohort && (

                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                        {/* Cohort Image */}
                        <div className="mb-4 h-64 w-full overflow-hidden rounded-xl bg-gray-100">
                            <img
                                src={cohort.filePath || "/images/dummy.png"}
                                alt={cohort.name}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Image Management */}
                        <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-5">

                            <h3 className="mb-4 font-semibold text-gray-800">
                                Manage Cohort Image
                            </h3>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setSelectedFile(e.target.files?.[0] || null)
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm"
                            />

                            <div className="mt-4 flex flex-wrap gap-3">

                                {!cohort.filePath ? (

                                    <button
                                        type="button"
                                        disabled={!selectedFile}
                                        onClick={() => {
                                            if (selectedFile) {
                                                fileAdd(
                                                    selectedFile,
                                                    cohort.id,
                                                    AppModule.Cohort
                                                );
                                            }
                                        }}
                                        className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Add Image
                                    </button>

                                ) : (

                                    <>
                                        <button
                                            type="button"
                                            disabled={!selectedFile}
                                            onClick={() => {
                                                if (selectedFile) {
                                                    fileUpdate(
                                                        selectedFile,
                                                        cohort.id,
                                                        AppModule.Cohort
                                                    );
                                                }
                                            }}
                                            className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Update Image
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileDelete(
                                                    cohort.id,
                                                    AppModule.Cohort
                                                )
                                            }
                                            className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
                                        >
                                            Delete Image
                                        </button>
                                    </>

                                )}

                            </div>
                        </div>

                        <h2 className="mb-1 text-2xl font-bold text-gray-900">
                            {cohort.name}
                        </h2>

                        <p className="mb-6 font-medium text-indigo-600">
                            {cohort.courseName}
                        </p>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Cohort Name
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {cohort.name}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Course Name
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {cohort.courseName}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Capacity
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {cohort.capacity} Students
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Classes Per Week
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {cohort.classesPerWeek}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Duration
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {cohort.durationWeeks} Weeks
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Current Status
                                </label>
                                <p className="mt-1 font-semibold text-indigo-600">
                                    {CohortStatus[cohort.status]}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Public Status
                                </label>
                                <p className={`mt-1 font-semibold ${
                                    cohort.isPublic
                                        ? "text-green-600"
                                        : "text-red-600"
                                }`}>
                                    {cohort.isPublic ? "Public" : "Private"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    Start Date
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {new Date(cohort.startDate).toDateString()}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-500">
                                    End Date
                                </label>
                                <p className="mt-1 text-gray-900">
                                    {new Date(cohort.endDate).toDateString()}
                                </p>
                            </div>

                        </div>

                        {/* Overview */}
                        <div className="mt-6 border-t pt-5">

                            <label className="mb-2 block font-semibold text-gray-700">
                                Overview
                            </label>

                            <p className="text-sm leading-6 text-gray-600">
                                {cohort.overview || "No overview available"}
                            </p>

                        </div>

                        {/* Actions */}
                        <div className="mt-6 border-t pt-5">

                            <label className="mb-2 block font-semibold text-gray-700">
                                Update Cohort Status
                            </label>

                            <select
                                id="cohortStatus"
                                defaultValue={cohort.status}
                                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-indigo-500"
                            >
                                {getEnumKeyValue(CohortStatus).map((item) => (
                                    <option key={item.key} value={item.key}>
                                        {item.value as any}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={() => {
                                    const status = document.getElementById(
                                        "cohortStatus"
                                    ) as HTMLSelectElement;

                                    updateStatus(
                                        cohort.id,
                                        Number(status.value) as CohortStatus
                                    );
                                }}
                                className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700"
                            >
                                Update Status
                            </button>

                            {/* Update Cohort Details */}
                            <button
                                onClick={() => {
                                    navigate("/update-cohort/" + cohort.id);
                                }}
                                className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700"
                            >
                                Update Cohort Details
                            </button>

                            {/* Toggle Public / Private */}
                            {getUserRole() === "SuperAdmin" && (
                                <button
                                    onClick={() => ToggleCohortPublic(cohort.id)}
                                    className={`mt-4 w-full rounded-lg px-4 py-3 font-semibold text-white ${
                                        cohort.isPublic
                                            ? "bg-red-600 hover:bg-red-700"
                                            : "bg-green-600 hover:bg-green-700"
                                    }`}
                                >
                                    {cohort.isPublic
                                        ? "Make Private"
                                        : "Make Public"}
                                </button>
                            )}

                        </div>

                    </div>
                )}

            </div>

        </div>
    );
};

export default GetCohortDetails;
