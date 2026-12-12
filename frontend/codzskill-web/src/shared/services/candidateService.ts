import { apiClient } from "../api/axiosInstance";
import type { CandidateResponse } from "../types";
import type { Result } from "../utilis/result";

export const candidateProfile=async():Promise<Result<CandidateResponse>>=>{
    return (await apiClient.get<Result<CandidateResponse>>("/candidate/get-candidate-profile")).data
}