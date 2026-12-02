import { apiClient } from "../api/axiosInstance";
import type { PermissionRequest, PermissionResponse, PermissionUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const createPermission=async(model:PermissionRequest):Promise<Result<PermissionResponse>>=>{
 return (await apiClient.post<Result<PermissionResponse>>("permission/create-permission",model))?.data
}

export const getAllPermissions=async():Promise<Result<PermissionResponse[]>>=>{
 return (await apiClient.get<Result<PermissionResponse[]>>("permission/all-permissions"))?.data
}

export const getPermissionById=async(id:string):Promise<Result<PermissionResponse>>=>{
 return (await apiClient.get<Result<PermissionResponse>>("permission/"+id))?.data
}

export const deletePermissionById=async(id:string):Promise<Result<PermissionResponse>>=>{
 return (await apiClient.delete<Result<PermissionResponse>>("permission/"+id))?.data
}

export const updatePermission=async(model:PermissionUpdateRequest):Promise<Result<PermissionResponse>>=>{
 return (await apiClient.put<Result<PermissionResponse>>("permission/update-permission",model))?.data
}