import { useForm } from "react-hook-form";
import type {
    PermissionResponse,
    RolePermissionRequest,
    RoleResponse
} from "../../shared/types";
import { useEffect, useState } from "react";
import { createRolePermission } from "../../shared/services/rolePermissionService";
import { toast } from "react-toastify";
import { getRoles } from "../../shared/services/roleService";
import { getAllPermissions } from "../../shared/services/permissionService";

const CreateRolePermission = () => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<RolePermissionRequest>();

    const [roles, SetRole] = useState<RoleResponse[]>([]);
    const [permissions, SetPermission] = useState<PermissionResponse[]>([]);

    const submit = async (model: RolePermissionRequest) => {

        const response = await createRolePermission(model);
        console.log(response)

        if (response.isSuccess) {
            toast.success(response.message);
            reset();
        }
        else {
            toast.error(response.problemDetails?.title);
        }
    };

    const fetchAllRoles = async () => {

        const response = await getRoles();

        if (response.isSuccess) {
            SetRole(response.data ?? []);
        }
        else {
            toast.error(response.problemDetails?.title);
        }
    };

    const fetchAllPermissions = async () => {

        const response = await getAllPermissions();

        if (response.isSuccess) {
            SetPermission(response.data ?? []);
        }
        else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchAllPermissions();
        fetchAllRoles();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-2xl">

                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Assign Permissions To Role
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Select a role and assign multiple permissions.
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                            🔐
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Role Permission Details
                            </h2>

                            <p className="text-sm text-gray-500">
                                Configure role access permissions.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(submit)} className="space-y-5">

                        {/* Role Dropdown */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Select Role
                            </label>

                            <select
                                {...register("roleId", {
                                    required: "Please select a role"
                                })}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            >
                                <option value="">Select Role</option>

                                {roles.map((role) => (
                                    <option key={role.id} value={role.id}>
                                        {role.name}
                                    </option>
                                ))}
                            </select>

                            {errors.roleId && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.roleId.message}
                                </p>
                            )}
                        </div>

                        {/* Multiple Permissions */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Select Permissions
                            </label>

                            <select
                                multiple
                                {...register("permissionIds", {
                                    validate: (value) =>
                                        value?.length > 0 ||
                                        "Please select at least one permission"
                                })}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                size={Math.min(permissions.length || 4, 6)}
                            >
                                {permissions.map((permission) => (
                                    <option
                                        key={permission.id}
                                        value={permission.id}
                                        className="p-2"
                                    >
                                        {permission.name}
                                    </option>
                                ))}
                            </select>

                            <p className="mt-1 text-xs text-gray-400">
                                Hold Ctrl (Windows) or Command (Mac) to select multiple permissions.
                            </p>

                            {errors.permissionIds && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.permissionIds.message}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                            <button
                                type="button"
                                onClick={() => reset()}
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? "Assigning..." : "Assign Permissions"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateRolePermission;