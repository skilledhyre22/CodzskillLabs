
import { useForm } from "react-hook-form";
import type { PermissionRequest } from "../../shared/types";
import { createPermission } from "../../shared/services/permissionService";
import { toast } from "react-toastify";

const CreatePermission = () => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<PermissionRequest>();

    const submit = async (model: PermissionRequest) => {
        const response = await createPermission(model);

        if (response.isSuccess) {
            toast.success(response.message);
            reset();
        }
        else {
            toast.error(response.problemDetails?.title);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-3xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Create Permission
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a new permission to your authorization system.
                    </p>
                </div>

                {/* Form Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                            <span className="text-2xl">🛡️</span>
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Permission Details
                            </h2>
                            <p className="text-sm text-gray-500">
                                Enter the permission information below.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(submit)} className="space-y-5">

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
                                        message: "Minimum 3 characters required"
                                    }
                                })}
                                placeholder="e.g. User.Create"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.name.message}
                                </p>
                            )}

                            <p className="mt-1 text-xs text-gray-400">
                                Use a meaningful name like User.Create or Course.Delete.
                            </p>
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
                                        message: "Minimum 5 characters required"
                                    }
                                })}
                                rows={4}
                                placeholder="Describe what this permission allows..."
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            {errors.description && (
                                <p className="mt-1 text-sm text-red-500">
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
                                Clear
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? "Creating..." : "Create Permission"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreatePermission;
