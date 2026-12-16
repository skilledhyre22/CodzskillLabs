import { apiClient } from "../api/axiosInstance";
import type { CohortCurriculumRequest, CohortCurriculumResponse, CohortCurriculumUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const addCohortCurriculum=async(model:CohortCurriculumRequest):Promise<Result<CohortCurriculumResponse>>=>{
    return (await apiClient.post<Result<CohortCurriculumResponse>>("cohortcurriculum/add-cohort-curriculum",model))?.data
}

export const updateCohortCurriculum=async(model:CohortCurriculumUpdateRequest):Promise<Result<CohortCurriculumResponse>>=>{
    return (await apiClient.put<Result<CohortCurriculumResponse>>("cohortcurriculum/update-cohort-curriculum",model))?.data
}

export const getCohortCurriculumbyId=async(id:string):Promise<Result<CohortCurriculumResponse>>=>{
    return (await apiClient.get<Result<CohortCurriculumResponse>>("cohortcurriculum/"+id,))?.data
}

export const getCohortCurriculum=async():Promise<Result<CohortCurriculumResponse[]>>=>{
    return (await apiClient.get<Result<CohortCurriculumResponse[]>>("cohortcurriculum/all-cohort-curriculums",))?.data
}


export const deleteCohortCurriculum=async(id:string):Promise<Result<CohortCurriculumResponse>>=>{
    return (await apiClient.delete<Result<CohortCurriculumResponse>>("cohortcurriculum/delete-cohort-curriculum/"+id,))?.data
}

