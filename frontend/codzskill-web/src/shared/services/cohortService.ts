import { apiClient } from "../api/axiosInstance";
import type { AssignTrainerResponse, AssignTrainerToCohortRequest, ChangeCohortTrainerRequest, CohortRequest, CohortResponse, CohortTrainerResponse, CohortUpdateRequest, CohortUpdateStatus } from "../types";
import type { Result } from "../utilis/result";

export const createCohort=async(model:CohortRequest):Promise<Result<CohortResponse>>=>{

 return (await apiClient.post<Result<CohortResponse>>("cohort/create-cohort",model))?.data;

}

export const updateCohort=async(id:string,model:CohortUpdateRequest):Promise<Result<CohortResponse>>=>{

 return (await apiClient.put<Result<CohortResponse>>("cohort/update-cohort/"+id,model))?.data;

}

export const updateCohortStatus=async(id:string,model:CohortUpdateStatus):Promise<Result<CohortResponse>>=>{

 return (await apiClient.put<Result<CohortResponse>>("cohort/update-status/"+id,model))?.data;

}


export const getAllCohorts=async():Promise<Result<CohortResponse[]>>=>{

 return (await apiClient.get<Result<CohortResponse[]>>("cohort/all-cohorts"))?.data;

}

export const getCohortById=async(id:string):Promise<Result<CohortResponse>>=>{

 return (await apiClient.get<Result<CohortResponse>>("/cohort/cohort/"+id))?.data;

}

export const getCohortByCourseId=async(id:string):Promise<Result<CohortResponse[]>>=>{

 return (await apiClient.get<Result<CohortResponse[]>>("cohort/course-id/"+id))?.data;

}

export const getCohortBySpecificUser=async():Promise<Result<CohortResponse[]>>=>{

 return (await apiClient.get<Result<CohortResponse[]>>("cohort/by-specific-user"))?.data;

}

export const getPublishedCohorts=async():Promise<Result<CohortResponse[]>>=>{

 return (await apiClient.get<Result<CohortResponse[]>>("cohort/published-cohorts"))?.data;

}


export const assignTrainerToCohort = async(model: AssignTrainerToCohortRequest):Promise<Result<AssignTrainerResponse>> => {
  const response = await apiClient.post<Result<AssignTrainerResponse>>(
    "Cohort/assign-trainer-to-cohort",
    model
  );

  return response.data;
};

export const changeCohortTrainer = async (
  model: ChangeCohortTrainerRequest
):Promise<Result<AssignTrainerResponse>> => {
  const response = await apiClient.put<Result<AssignTrainerResponse>>(
    "Cohort/change-trainer-to-cohort",
    model
  );

  return response.data;
};

export const removeTrainerFromCohort = async (cohortId: string):Promise<Result<AssignTrainerResponse>> => {
  const response = await apiClient.delete<Result<AssignTrainerResponse>>(
    `Cohort/remove-trainer-from-cohort/${cohortId}`
  );
  return response.data;
};

export const toggleCohortVisibility = async (cohortId: string):Promise<Result<boolean>> => {
  const response = await apiClient.put<Result<boolean>>(
    `Cohort/toggle-cohort-visibility/${cohortId}`
  );

  return response.data;
};

export const getPublicCohorts=async(id:string):Promise<Result<CohortResponse[]>>=>{
    return (await apiClient.get<Result<CohortResponse[]>>("cohort/get-public-cohorts/"+id))?.data
}

export const getCohortTrainer = async (cohortId: string):Promise<Result<CohortTrainerResponse>> => {
  const response = await apiClient.get<Result<CohortTrainerResponse>>(
    `Cohort/get-cohort-trainer/${cohortId}`
  );
  return response.data;
};


