import { useForm } from "react-hook-form";
import type {
    PermissionResponse,
    UserListResponse,
    UserPermissionRequest
} from "../../shared/types";

import { getAllUsers } from "../../shared/services/userService";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllPermissions } from "../../shared/services/permissionService";
import { createUserPermission } from "../../shared/services/userPermissionService";

const CreateUserPermission = () => {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm<UserPermissionRequest>();

    const [users, SetUsers] = useState<UserListResponse[]>([]);
    const [permissions, SetPermissions] = useState<PermissionResponse[]>([]);

    const fetchAllUsers = async () => {
        const response = await getAllUsers();

        if (response.isSuccess) {
            SetUsers(response.data);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    const fetchAllPermissions = async () => {
        const response = await getAllPermissions();

        if (response.isSuccess) {
            SetPermissions(response.data);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    const submit = async (model: UserPermissionRequest) => {
        const response = await createUserPermission(model);

        if (response.isSuccess) {
            toast.success(response.message);
            reset();
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchAllPermissions();
        fetchAllUsers();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">

                <h2 className="mb-2 text-2xl font-bold text-gray-800">
                    Grant User Permission
                </h2>

                <p className="mb-7 text-sm text-gray-500">
                    Assign or deny a specific permission to a user.
                </p>

                <form onSubmit={handleSubmit(submit)} className="space-y-6">

                    {/* User */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Select User
                        </label>

                        <select
                            {...register("userId", {
                                required: "Please select a user"
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-violet-500"
                        >
                            <option value="">Select User</option>

                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.firstName} {user.lastName} ({user.email})
                                </option>
                            ))}
                        </select>

                        {errors.userId && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.userId.message}
                            </p>
                        )}
                    </div>

                    {/* Permission */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Select Permission
                        </label>

                        <select
                            {...register("permissionId", {
                                required: "Please select a permission"
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-violet-500"
                        >
                            <option value="">Select Permission</option>

                            {permissions.map((permission) => (
                                <option key={permission.id} value={permission.id}>
                                    {permission.name}
                                </option>
                            ))}
                        </select>

                        {errors.permissionId && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.permissionId.message}
                            </p>
                        )}
                    </div>

                    {/* IsGranted */}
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
                                        setValueAs: (value) => value === "true",
                                        validate: (value) =>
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
                                        setValueAs: (value) => value === "true",
                                        validate: (value) =>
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
                        className="w-full rounded-lg bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? "Saving..." : "Assign Permission"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CreateUserPermission;