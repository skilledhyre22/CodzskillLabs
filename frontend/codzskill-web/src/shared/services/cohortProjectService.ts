import { apiClient } from "../api/axiosInstance";
import type { CohortProjectRequest, CohortProjectResponse, CohortProjectUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const addCohortProject=async(model:CohortProjectRequest):Promise<Result<CohortProjectResponse>>=>{
    return (await apiClient.post<Result<CohortProjectResponse>>("cohortproject/add-cohort-project",model))?.data
}

export const updateCohortProject=async(model:CohortProjectUpdateRequest):Promise<Result<CohortProjectResponse>>=>{
    return (await apiClient.put<Result<CohortProjectResponse>>("cohortproject/update-cohort-project",model))?.data
}

export const deleteCohortProject=async(id:string):Promise<Result<CohortProjectResponse>>=>{
    return (await apiClient.delete<Result<CohortProjectResponse>>("cohortproject/delete-cohort-project/"+id,))?.data;
}

export const getCohortProjectById=async(id:string):Promise<Result<CohortProjectResponse>>=>{
    return (await apiClient.get<Result<CohortProjectResponse>>("cohortproject/"+id))?.data;
}

export const getAllCohortProject=async():Promise<Result<CohortProjectResponse[]>>=>{
    return (await apiClient.get<Result<CohortProjectResponse[]>>("cohortproject/all-cohorts-projects"))?.data;
}
