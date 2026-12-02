import { useParams } from "react-router-dom";
import {
    getPermissionById,
    updatePermission
} from "../../shared/services/permissionService";
import { useForm } from "react-hook-form";
import type { PermissionUpdateRequest } from "../../shared/types";
import { useEffect } from "react";
import { toast } from "react-toastify";

const UpdatePermission = () => {

    const { id } = useParams();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<PermissionUpdateRequest>();

    const fetchById = async () => {

        if (!id) {
            toast.error("Permission ID is missing");
            return;
        }

        const response = await getPermissionById(id);

        if (response.isSuccess && response.data) {
            reset({
                id: response.data.id,
                name: response.data.name,
                description: response.data.description
            });
        }
        else {
            toast.error(
                response.problemDetails?.title || "Permission not found"
            );
        }
    };

    const submit = async (model: PermissionUpdateRequest) => {

        const response = await updatePermission(model);

        if (response.isSuccess) {
            toast.success(response.message);
        }
        else {
            toast.error(
                response.problemDetails?.title || "Permission update failed"
            );
        }
    };

    useEffect(() => {
        fetchById();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-2xl">

                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Update Permission
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Update permission details and save your changes.
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                            🔐
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Permission Details
                            </h2>

                            <p className="text-sm text-gray-500">
                                Modify the information below.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit(submit)}
                        className="space-y-5"
                    >

                        {/* Permission Name */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Permission Name
                            </label>

                            <input
                                {...register("name", {
                                    required: "Permission name is required",
                                    minLength: {
                                        value: 3,
                                        message: "Name must contain at least 3 characters"
                                    }
                                })}
                                placeholder="Enter permission name"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            {errors.name && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Description
                            </label>

                            <textarea
                                {...register("description", {
                                    required: "Description is required",
                                    minLength: {
                                        value: 5,
                                        message: "Description must contain at least 5 characters"
                                    }
                                })}
                                rows={4}
                                placeholder="Enter permission description"
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            {errors.description && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.description.message}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                            <button
                                type="button"
                                onClick={() => reset()}
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? "Updating..." : "Update Permission"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdatePermission;