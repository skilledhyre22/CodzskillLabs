import { apiClient, authToken } from "../api/axiosInstance";
import type {  ForgotPasswordRequest, ForgotPasswordResponse, GoogleLoginRequest, LoginRequest, LoginResponse, RefreshTokenResponse,ResetPasswordRequest, ResetPasswordResponse, SignUpRequest, SignUpResponse, UserProfileResponse, UserUpdateRequest } from "../types";
import type { Result } from "../utilis/result";

export const signUp=async(model:SignUpRequest):Promise<Result<SignUpResponse>>=>{
  return (await apiClient.post<Promise<Result<SignUpResponse>>>("auth/sign-up",model))?.data
}

export const login=async(model:LoginRequest):Promise<Result<LoginResponse>>=>{
  return (await apiClient.post<Promise<Result<LoginResponse>>>("auth/login",model))?.data
}

export const googleLogin=async(model:GoogleLoginRequest):Promise<Result<LoginResponse>>=>{
  return (await apiClient.post<Promise<Result<LoginResponse>>>("auth/google-login",model))?.data
}

export const myProfile=async():Promise<Result<UserProfileResponse>>=>{
  return (await apiClient.get<Promise<Result<UserProfileResponse>>>("auth/my-profile"))?.data
}

export const updateMyProfile=async(model:UserUpdateRequest):Promise<Result<UserProfileResponse>>=>{
  return (await apiClient.put<Promise<Result<UserProfileResponse>>>("auth/update-profile",model))?.data
}

export const getUserRole = () => {
  const token = localStorage.getItem(authToken);

  if (!token) return null;

  const payload = JSON.parse(atob(token.split(".")[1]));

  return payload.role;
};

export const refreshToken=async(token:string):Promise<Result<RefreshTokenResponse>>=>{
  return (await apiClient.post<Result<RefreshTokenResponse>>("auth/refresh-token/"+ token)).data
}
export const forgotPassword = async (
  model: ForgotPasswordRequest
): Promise<Result<ForgotPasswordResponse>> => {
  return (await apiClient.post<Result<ForgotPasswordResponse>>(
    "auth/forgot-password",
    model
  )).data;
};


export const resetPassword = async (
  model: ResetPasswordRequest
): Promise<Result<ResetPasswordResponse>> => {
  return (await apiClient.post<Result<ResetPasswordResponse>>(
    "auth/reset-password",
    model
  )).data;
};