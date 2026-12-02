import { apiClient } from "../api/axiosInstance";
import type { UserPermissionRequest, UserPermissionResponse, UserPermissionUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const createUserPermission=async(model:UserPermissionRequest):Promise<Result<UserPermissionResponse>>=>{
 return (await apiClient.post("userpermission/create-user-permission",model))?.data
}

export const getAllUserPermissions=async():Promise<Result<UserPermissionResponse[]>>=>{
 return (await apiClient.get<Result<UserPermissionResponse[]>>("userpermission/all-user-permissions"))?.data
}

export const getUserPermissionById=async(id:string):Promise<Result<UserPermissionResponse>>=>{
 return (await apiClient.get<Result<UserPermissionResponse>>("userpermission/"+id))?.data
}

export const deleteUserPermission=async(id:string):Promise<Result<UserPermissionResponse>>=>{
 return (await apiClient.delete<Result<UserPermissionResponse>>("userpermission/"+id))?.data
}

export const updateUserPermission=async(model:UserPermissionUpdateRequest):Promise<Result<UserPermissionResponse>>=>{
 return (await apiClient.put<Result<UserPermissionResponse>>("userpermission/update-user-permission",model))?.data
}