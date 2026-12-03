import { useParams } from "react-router-dom";
import {
    getRolePermissionById,
    updateRolePermission
} from "../../shared/services/rolePermissionService";
import { useForm } from "react-hook-form";
import type {
    PermissionResponse,
    RolePermissionUpdateRequest,
    RoleResponse
} from "../../shared/types";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { getRoles } from "../../shared/services/roleService";
import { getAllPermissions } from "../../shared/services/permissionService";

const UpdateRolePermission = () => {

    const { id } = useParams();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<RolePermissionUpdateRequest>();

    const [roles, SetRole] = useState<RoleResponse[]>([]);
    const [permissions, SetPermission] = useState<PermissionResponse[]>([]);

    const fetchRolePermissionById = async () => {

        if (!id) {
            toast.error("Role Permission ID is missing");
            return;
        }

        const response = await getRolePermissionById(id);

        if (response.isSuccess && response.data) {
            reset({
                id: response.data.id,
                permissionId: response.data.permissionId,
                roleId: response.data.roleId
            });
        }
        else {
            toast.error(
                response.problemDetails?.title || "Role permission not found"
            );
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

    const submit = async (model: RolePermissionUpdateRequest) => {

        const response = await updateRolePermission(model);

        if (response.isSuccess) {
            toast.success(response.message);
        }
        else {
            toast.error(
                response.problemDetails?.title || "Update failed"
            );
        }
    };

    useEffect(() => {
        fetchRolePermissionById();
        fetchAllRoles();
        fetchAllPermissions();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-2xl">

                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Update Role Permission
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Change the role or permission assigned to this mapping.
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
                                Update the assigned role and permission.
                            </p>
                        </div>

                    </div>

                    <form
                        onSubmit={handleSubmit(submit)}
                        className="space-y-5"
                    >

                        {/* Hidden Mapping ID */}
                        <input type="hidden" {...register("id")} />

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

                        {/* Permission Dropdown */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Select Permission
                            </label>

                            <select
                                {...register("permissionId", {
                                    required: "Please select a permission"
                                })}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            >
                                <option value="">Select Permission</option>

                                {permissions.map((permission) => (
                                    <option
                                        key={permission.id}
                                        value={permission.id}
                                    >
                                        {permission.name}
                                    </option>
                                ))}
                            </select>

                            {errors.permissionId && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.permissionId.message}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                            <button
                                type="button"
                                onClick={fetchRolePermissionById}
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

export default UpdateRolePermission;