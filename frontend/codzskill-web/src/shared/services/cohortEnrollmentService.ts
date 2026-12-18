import { apiClient } from "../api/axiosInstance";
import type { AdminCohortEnrollmentDetailsResponse, AllCohortEnrollmentResponse, CohortEnrollmentCancelRequest, CohortEnrollmentRequest, CohortEnrollmentResponse, MyCohortEnrollmentResponse } from "../types";
import type { Result } from "../utilis/result";

export const createEnrollment=async(model:CohortEnrollmentRequest):Promise<Result<CohortEnrollmentResponse>>=>{
    return (await apiClient.post<Result<CohortEnrollmentResponse>>("cohortenrollment/create-enrollment",model))?.data
}

export const cancelEnrollment=async(model:CohortEnrollmentCancelRequest):Promise<Result<CohortEnrollmentResponse>>=>{
    return (await apiClient.put<Result<CohortEnrollmentResponse>>("cohortenrollment/cancel-enrollment",model))?.data
}

export const myEnrollmentResponse=async():Promise<Result<MyCohortEnrollmentResponse[]>>=>{
    return (await apiClient.get<Result<MyCohortEnrollmentResponse[]>>("cohortenrollment/my-enrollments"))?.data
}

export const getEnrollmentResponseById=async(id:string):Promise<Result<CohortEnrollmentResponse>>=>{
    return (await apiClient.get<Result<CohortEnrollmentResponse>>("cohortenrollment/"+id))?.data
}

export const getAllEnrollMents=async():Promise<Result<AllCohortEnrollmentResponse[]>>=>{
    return (await apiClient.get<Result<AllCohortEnrollmentResponse[]>>("cohortenrollment/all-enrollments"))?.data
}

export const getEnrollMentFullDetails=async(id:string):Promise<Result<AdminCohortEnrollmentDetailsResponse>>=>{
    return (await apiClient.get<Result<AdminCohortEnrollmentDetailsResponse>>("cohortenrollment/enrollment-by-id/"+id))?.data
}