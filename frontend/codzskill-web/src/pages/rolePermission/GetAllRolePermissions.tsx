import { useEffect, useState } from "react";
import type { RolePermissionResponse } from "../../shared/types";
import { getAllRolePermissions } from "../../shared/services/rolePermissionService";
import { toast } from "react-toastify";
import { deleteRolePermission } from "../../shared/services/rolePermissionService";
import { useNavigate } from "react-router-dom";

const GetAllRolePermissions = () => {

    const [rolePermissions, SetRolePermission] = useState<RolePermissionResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate=useNavigate();

    const fetchAllRolePermissions = async () => {

        setIsLoading(true);

        const response = await getAllRolePermissions();

        if (response.isSuccess) {
            SetRolePermission(response.data ?? []);
        }
        else {
            SetRolePermission([]);
            toast.error(response.problemDetails?.title || "Unable to fetch role permissions");
        }

        setIsLoading(false);
    };

    useEffect(() => {
        fetchAllRolePermissions();
    }, []);

const deleteRolePermissionHandler = async (id: string) => {
    const response = await deleteRolePermission(id);

    if (response.isSuccess) {
        toast.success(response.message);
        fetchAllRolePermissions();
    }
    else {
        toast.error(response.problemDetails?.title);
    }
};

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Role Permission Management
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            View permissions assigned to different roles.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 px-5 py-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-xl">
                            🔐
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Total Assignments
                            </p>

                            <p className="text-xl font-bold text-violet-700">
                                {rolePermissions.length}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Loading */}
                {isLoading ? (

                    <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">

                        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600"></div>

                        <p className="mt-4 text-sm text-gray-500">
                            Loading role permissions...
                        </p>

                    </div>

                ) : rolePermissions.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-50 text-3xl">
                            🔐
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-gray-800">
                            No Role Permissions Found
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            No permissions have been assigned to any role yet.
                        </p>

                    </div>

                ) : (

                    /* Permission Cards */
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {rolePermissions.map((rolepermission) => (

                            <div
                                key={rolepermission.id}
                                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
                            >

                                <div className="mb-4 flex items-center justify-between">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl">
                                        🛡️
                                    </div>

                                    <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                                        Assigned
                                    </span>

                                </div>

                                <h2 className="text-lg font-semibold text-gray-800">
                                    {rolepermission.permissionName?.trim()
                                        ? rolepermission.permissionName
                                        : "Permission name not available"}
                                </h2>

                                <div className="mt-4 border-t border-gray-100 pt-4">

                                    <p className="text-xs text-gray-400">
                                        Assigned Role
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-gray-700">
                                        {rolepermission.roleName?.trim()
                                            ? rolepermission.roleName
                                            : "Role name not available"}
                                    </p>

                                </div>

                                <div className="mt-4">

                                    <p className="text-xs text-gray-400">
                                        Role Permission ID
                                    </p>

                                    <p className="mt-1 break-all font-mono text-xs text-gray-500">
                                        {rolepermission.id}
                                    </p>

                                </div>

                                <div className="mt-5 border-t border-gray-100 pt-4">
    <button
        type="button"
        onClick={() => deleteRolePermissionHandler(rolepermission.id)}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.98]"
    >
        <span>🗑️</span>
        Remove Permission
    </button>
    <button
        type="button"
        onClick={() => navigate("/update-role-permission/"+rolepermission.id)}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.98]"
    >
        <span>🗑️</span>
        Edit Permission
    </button>
</div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default GetAllRolePermissions;