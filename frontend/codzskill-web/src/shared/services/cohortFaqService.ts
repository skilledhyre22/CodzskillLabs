import { apiClient } from "../api/axiosInstance";
import type { CohortFaqRequest, CohortFaqResponse, CohortFaqUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const addCohortFaq=async(model:CohortFaqRequest):Promise<Result<CohortFaqResponse>>=>{
    return (await apiClient.post<Result<CohortFaqResponse>>("cohortfaq/add-cohort-faq",model))?.data
}

export const updateCohortFaq=async(model:CohortFaqUpdateRequest):Promise<Result<CohortFaqResponse>>=>{
    return (await apiClient.put<Result<CohortFaqResponse>>("cohortfaq/update-cohort-faq",model))?.data
}

export const deleteCohortFaq=async(id:string):Promise<Result<CohortFaqResponse>>=>{
    return (await apiClient.delete<Result<CohortFaqResponse>>("cohortfaq/delete-cohort-faq/"+id))?.data
}

export const getCohortFaqById=async(id:string):Promise<Result<CohortFaqResponse>>=>{
    return (await apiClient.get<Result<CohortFaqResponse>>("cohortfaq/"+id))?.data
}

export const getAllCohortFaq=async():Promise<Result<CohortFaqResponse[]>>=>{
    return (await apiClient.get<Result<CohortFaqResponse[]>>("cohortfaq/all-cohort-faq"))?.data
}