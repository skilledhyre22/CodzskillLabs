import { apiClient } from "../api/axiosInstance";
import type { AppFileResponse } from "../types";
import type { Result } from "../utilis/result";

export const addFile=async(file:File,entityId:string,appModule:Number):Promise<Result<AppFileResponse>>=>{
    const formData = new FormData();

    formData.append("file", file);
    formData.append("entityId", entityId);
    formData.append("appModule", appModule.toString());

    return (await apiClient.post<Result<AppFileResponse>>("appfile/add-file",formData))?.data
};


export const updateFile = async (file: File,entityId: string,appModule: number):Promise<Result<AppFileResponse>> => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("entityId", entityId);
    formData.append("appModule", appModule.toString());

    return (await apiClient.put<Result<AppFileResponse>>("AppFile/update-file", formData)).data;
    
};

export const deleteFile = async (entityId: string,appModule: number):Promise<Result<AppFileResponse>> => {
    return (await apiClient.delete("AppFile/delete-file", {
        params: { entityId, appModule }
    })).data;
};


export const addMultipleFiles = async (
    files: FileList,
    entityId: string,
    appModule: number
): Promise<Result<AppFileResponse[]>> => {

    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
    }

    formData.append("entityId", entityId);
    formData.append("appModule", appModule.toString());

    return (await apiClient.post<Result<AppFileResponse[]>>(
        "appfile/add-multiple-files",
        formData
    )).data;
};