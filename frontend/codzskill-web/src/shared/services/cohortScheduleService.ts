import { apiClient } from "../api/axiosInstance";
import type { CohortScheduleRequest, CohortScheduleResponse, CohortScheduleUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const addCohortSchdedule=async(model:CohortScheduleRequest):Promise<Result<CohortScheduleResponse>>=>{
 return(await apiClient.post<Result<CohortScheduleResponse>>("cohortschedule/add-cohort-schedule",model))?.data
}

export const updateCohortSchdedule=async(model:CohortScheduleUpdateRequest):Promise<Result<CohortScheduleResponse>>=>{
 return(await apiClient.put<Result<CohortScheduleResponse>>("cohortschedule/update-cohort-schedule",model))?.data
}

export const deleteCohortSchdedule=async(id:string):Promise<Result<CohortScheduleResponse>>=>{
 return(await apiClient.delete<Result<CohortScheduleResponse>>("cohortschedule/delete-cohort-schedule/"+id))?.data
}

export const getCohortSchdeduleById=async(id:string):Promise<Result<CohortScheduleResponse>>=>{
 return(await apiClient.get<Result<CohortScheduleResponse>>("cohortschedule/"+id))?.data
}

export const getAllCohortSchdedule=async():Promise<Result<CohortScheduleResponse[]>>=>{
 return(await apiClient.get<Result<CohortScheduleResponse[]>>("cohortschedule/all-cohort-schedules"))?.data
}