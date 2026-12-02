import { apiClient } from "../api/axiosInstance";
import type { RolePermissionRequest, RolePermissionResponse, RolePermissionUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const createRolePermission=async(model:RolePermissionRequest):Promise<Result<RolePermissionResponse[]>>=>{
 return (await apiClient.post<Result<RolePermissionResponse[]>>("rolepermission/create-role-permission",model))?.data 
}

export const getAllRolePermissions=async():Promise<Result<RolePermissionResponse[]>>=>{
 return (await apiClient.get<Result<RolePermissionResponse[]>>("rolepermission/all-role-permissions"))?.data 
}

export const getRolePermissionById=async(id:string):Promise<Result<RolePermissionResponse>>=>{
 return (await apiClient.get<Result<RolePermissionResponse>>("rolepermission/"+id))?.data 
}

export const updateRolePermission=async(model:RolePermissionUpdateRequest):Promise<Result<RolePermissionResponse>>=>{
 return (await apiClient.put<Result<RolePermissionResponse>>("rolepermission/update-role-permission",model))?.data 
}

export const deleteRolePermission=async(id:string):Promise<Result<RolePermissionResponse>>=>{
 return (await apiClient.delete<Result<RolePermissionResponse>>("rolepermission/"+id))?.data;
}