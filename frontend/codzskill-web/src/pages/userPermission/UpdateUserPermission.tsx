
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import type { UserPermissionUpdateRequest } from "../../shared/types";
import {
    getUserPermissionById,
    updateUserPermission
} from "../../shared/services/userPermissionService";
import { toast } from "react-toastify";
import { useEffect } from "react";

const UpdateUserPermission = () => {
    const { id } = useParams();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<UserPermissionUpdateRequest>();

    const fetchById = async () => {
        if (!id) return;

        const response = await getUserPermissionById(id);

        if (response.isSuccess) {
            reset({
                id: response.data.id,
                isGranted: response.data.isGranted
            });
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    const submit = async (model: UserPermissionUpdateRequest) => {
        const response = await updateUserPermission(model);

        if (response.isSuccess) {
            toast.success(response.message);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchById();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">

                <h2 className="mb-2 text-2xl font-bold text-gray-800">
                    Update User Permission
                </h2>

                <p className="mb-7 text-sm text-gray-500">
                    Change the permission access for this user.
                </p>

                <form onSubmit={handleSubmit(submit)} className="space-y-6">

                    <input type="hidden" {...register("id")} />

                    <div>
                        <label className="mb-3 block text-sm font-semibold text-gray-700">
                            Permission Access
                        </label>

                        <div className="flex gap-6">
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    value="true"
                                    {...register("isGranted", {
                                        setValueAs: value => value === "true",
                                        validate: value =>
                                            typeof value === "boolean" ||
                                            "Please select permission access"
                                    })}
                                    className="accent-violet-600"
                                />
                                <span className="text-sm text-gray-700">
                                    Allow
                                </span>
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    value="false"
                                    {...register("isGranted", {
                                        setValueAs: value => value === "true",
                                        validate: value =>
                                            typeof value === "boolean" ||
                                            "Please select permission access"
                                    })}
                                    className="accent-red-600"
                                />
                                <span className="text-sm text-gray-700">
                                    Deny
                                </span>
                            </label>
                        </div>

                        {errors.isGranted && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.isGranted.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-lg bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60"
                    >
                        {isSubmitting ? "Updating..." : "Update Permission"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default UpdateUserPermission;
