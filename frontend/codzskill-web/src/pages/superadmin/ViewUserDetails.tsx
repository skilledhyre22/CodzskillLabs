
import { useNavigate, useParams } from "react-router-dom";
import {
  deleteUser,
  getUserById,
  restoreUser,
  updateStatus,
  assignRole,
  
} from "../../shared/services/userService";
import { useEffect, useState } from "react";
import type {
  UserDetailsResponse,
  RoleResponse,
} from "../../shared/types";
import { toast } from "react-toastify";
import { assignMultipleRoles, getRoles, removeRole } from "../../shared/services/roleService";

const ViewUserDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [user, Setuser] = useState<UserDetailsResponse>();
  const [roles, setRoles] = useState<RoleResponse[]>([]);

  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([]);

  const fetchById = async () => {
    const response = await getUserById(id as string);

    if (response.isSuccess) {
      Setuser(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const AllRoles = async () => {
    const response = await getRoles();

    if (response.isSuccess) {
      setRoles(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  useEffect(() => {
    fetchById();
    AllRoles();
  }, []);

  const changeStatus = async () => {
    const response = await updateStatus(id as string, {
      isActive: !user?.isActive,
    });

    if (response.isSuccess) {
      toast.success(response.message);
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const DeleteUser = async (userId: string) => {
    const response = await deleteUser(userId);

    if (response.isSuccess) {
      toast.success(response.message);
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const RestoreUser = async (userId: string) => {
    const response = await restoreUser(userId);

    if (response.isSuccess) {
      toast.success(response.message);
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  // Assign Single Role
  const handleAssignRole = async () => {
    if (!selectedRoleId) {
      toast.error("Please select a role");
      return;
    }

    const response = await assignRole({
      userId: id as string,
      roleId: selectedRoleId,
    });

    if (response.isSuccess) {
      toast.success(response.message);
      setSelectedRoleId("");
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  // Assign Multiple Roles
  const handleAssignMultipleRoles = async () => {
    if (selectedRoleIds.length === 0) {
      toast.error("Please select at least one role");
      return;
    }

    const response = await assignMultipleRoles({
      userId: id as string,
      roleIds: selectedRoleIds,
    });

    if (response.isSuccess) {
      toast.success(response.message);
      setSelectedRoleIds([]);
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  // Remove Role
  const handleRemoveRole = async (roleId: string) => {
    const response = await removeRole({
      userId: id as string,
      roleId: roleId,
    });

    if (response.isSuccess) {
      toast.success(response.message);
      fetchById();
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  if (!user) {
    return <p className="p-6 text-gray-500">Loading user details...</p>;
  }

  // Roles which are not already assigned
  const availableRoles = roles.filter(
    (role) => !user.roles.some((userRole) => userRole.roleId === role.id)
  );

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          User Details
        </h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="font-semibold text-gray-800">
              {user.firstName} {user.lastName}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold text-gray-800">{user.email}</p>
          </div>

          {/* Assigned Roles */}
          <div>
            <p className="mb-2 text-sm text-gray-500">Assigned Roles</p>

            <div className="flex flex-wrap gap-2">
              {user.roles.map((role) => (
                <div
                  key={role.roleId}
                  className="flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700"
                >
                  <span>{role.roleName}</span>

                  {!user.isDeleted && (
                    <button
                      onClick={() => handleRemoveRole(role.roleId)}
                      className="font-bold text-red-600 hover:text-red-800"
                      title={`Remove ${role.roleName}`}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-500">Account Status</p>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                user.isActive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {user.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-500">Deleted Status</p>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                user.isDeleted
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {user.isDeleted ? "Deleted" : "Not Deleted"}
            </span>
          </div>
        </div>

        {/* User Actions */}
        <div className="mt-8 flex flex-wrap gap-3 border-t pt-5">
          <button
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            onClick={() => navigate("/update-user/" + user.id)}
          >
            Update User
          </button>

          {!user.isDeleted ? (
            <button
              onClick={() => DeleteUser(user.id)}
              className="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Delete User
            </button>
          ) : (
            <button
              onClick={() => RestoreUser(user.id)}
              className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Restore User
            </button>
          )}

          {!user.isDeleted && (
            <button
              onClick={changeStatus}
              className="rounded-lg bg-slate-700 px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              {user.isActive ? "Deactivate User" : "Activate User"}
            </button>
          )}
        </div>

        {/* Role Management */}
        {!user.isDeleted && (
          <div className="mt-6 space-y-6 border-t pt-5">

            {/* Assign Single Role */}
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-800">
                Assign Single Role
              </h3>

              <div className="flex flex-wrap gap-3">
                <select
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2"
                >
                  <option value="">Select Role</option>

                  {availableRoles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleAssignRole}
                  disabled={!selectedRoleId}
                  className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  Assign Role
                </button>
              </div>
            </div>

            {/* Assign Multiple Roles */}
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-800">
                Assign Multiple Roles
              </h3>

              <div className="space-y-3">
                {availableRoles.map((role) => (
                  <label
                    key={role.id}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRoleIds.includes(role.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRoleIds((prev) => [
                            ...prev,
                            role.id,
                          ]);
                        } else {
                          setSelectedRoleIds((prev) =>
                            prev.filter((id) => id !== role.id)
                          );
                        }
                      }}
                    />
                    {role.name}
                  </label>
                ))}

                <button
                  onClick={handleAssignMultipleRoles}
                  disabled={selectedRoleIds.length === 0}
                  className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                >
                  Assign Selected Roles
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default ViewUserDetails;
