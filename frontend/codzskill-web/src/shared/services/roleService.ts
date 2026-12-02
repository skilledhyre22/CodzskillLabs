import { apiClient } from "../api/axiosInstance";
import type { AssignMultipleRolesRequest, RemoveRoleRequest, RoleResponse } from "../types";
import type { Result } from "../utilis/result";

export const getRoles=async():Promise<Result<RoleResponse[]>>=>{
    return (await apiClient.get<Result<RoleResponse[]>>("role/get-all-roles"))?.data
}

export const assignMultipleRoles=async(model:AssignMultipleRolesRequest):Promise<Result<boolean>>=>{
  return (await apiClient.post<Result<boolean>>("auth/assign-multiple-roles",model))?.data
}

export const removeRole=async(model:RemoveRoleRequest):Promise<Result<boolean>>=>{
  return (await apiClient.delete<Result<boolean>>("auth/remove-role",{
    data:model
  }))?.data
  
}