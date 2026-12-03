
import { useEffect, useState } from "react";
import type { PermissionResponse } from "../../shared/types";
import { deletePermissionById, getAllPermissions } from "../../shared/services/permissionService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const GetAllPermissions = () => {

    const [permissions, SetPermission] = useState<PermissionResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate=useNavigate();

    const fetchAllPermissions = async () => {
        setIsLoading(true);

        const response = await getAllPermissions();

        if (response.isSuccess) {
            SetPermission(response.data ?? []);
        }
        else {
            SetPermission([]);
            toast.error(response.problemDetails?.title);
        }

        setIsLoading(false);
    };

    const DeletePermission=async(id:string)=>{
      const response=await deletePermissionById(id as string)
      if(response.isSuccess){
        toast.success(response.message)
        await fetchAllPermissions()
      }
      else{
        toast.error(response.problemDetails?.title)
      }
    }

    useEffect(() => {
        fetchAllPermissions();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Permission Management
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage and organize your system permissions.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-5 py-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                            <span className="text-lg">🛡️</span>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Total Permissions
                            </p>
                            <p className="text-xl font-bold text-violet-700">
                                {permissions.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Loading */}
                {isLoading ? (
                    <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
                        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600"></div>
                        <p className="mt-4 text-sm text-gray-500">
                            Loading permissions...
                        </p>
                    </div>
                ) : permissions.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-50 text-3xl">
                            🛡️
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-gray-800">
                            No Permissions Found
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                            There are currently no permissions available.
                            Please create a permission to get started.
                        </p>
                    </div>

                ) : (

                    /* Permission Cards */
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {permissions.map((permission) => (

                            <div
                                key={permission.id}
                                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
                            >

                                {/* Card Header */}
                                <div className="mb-4 flex items-start justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl">
                                        🔐
                                    </div>

                                   
                                </div>

                                {/* Permission Name */}
                                <h2 className="break-words text-lg font-semibold text-gray-800">
                                    {permission.name?.trim()
                                        ? permission.name
                                        : "Permission name not available"}
                                </h2>

                                {/* Description */}
                                <p className="mt-2 min-h-12 break-words text-sm leading-6 text-gray-500">
                                    {permission.description?.trim()
                                        ? permission.description
                                        : "Description not available"}
                                </p>

                                {/* Permission ID */}
                               

                                {/* Actions */}
                                <div className="mt-5 flex gap-3">

                                    <button onClick={()=>navigate("/update-permission/"+permission.id)}
                                        type="button"
                                        className="flex-1 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                                    >
                                        Edit
                                    </button>

                                    <button onClick={()=>DeletePermission(permission.id)}
                                        type="button"
                                        className="flex-1 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
                                    >
                                        Delete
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

export default GetAllPermissions;
