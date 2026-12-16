
import { apiClient } from "../api/axiosInstance";
import type { SyllabusRequest, SyllabusResponse } from "../types";
import type { Result } from "../utilis/result";

export const addSyllabus = async (
  cohortId: string,
  model: SyllabusRequest
):Promise<Result<SyllabusResponse>> => {
  const response = await apiClient.post<Result<SyllabusResponse>>(
    `CohortSyallabus/create-syallabus/${cohortId}`,
    model
  );
  return response.data;
};

export const getSyllabus = async (cohortId: string):Promise<Result<SyllabusResponse>>  => {
  const response = await apiClient.get<Result<SyllabusResponse>>(
    `CohortSyallabus/get-syallabus/${cohortId}`
  );
  return response.data;
};

export const updateSyllabus = async (
  cohortId: string,
  model: SyllabusRequest
):Promise<Result<SyllabusResponse>> => {
  const response = await apiClient.put<Result<SyllabusResponse>>(
    `CohortSyallabus/update-syallabus/${cohortId}`,
    model
  );
  return response.data;
};

export const deleteSyllabus = async (cohortId: string):Promise<Result<boolean>> => {
  const response = await apiClient.delete<Result<boolean>>(
    `CohortSyallabus/delete-syallabus/${cohortId}`
  );
  return response.data;
};

export const downloadSyllabus = async (cohortId: string) => {
  const response = await apiClient.get(
    `CohortSyallabus/download-syallabus/${cohortId}`,
    {
      responseType: "blob",
    }
  );
  return response.data;
};
