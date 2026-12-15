import type { AppModule, CohortStatus, CourseCategory, CourseStatus } from "../enums/Enums"

export interface SignUpRequest
{
   email:string,
   firstName:string,
   lastName:string,
   password:string
}

export interface SignUpResponse
{
  id:string,
  email:string,
  firstName:string,
  lastName:string
}

export interface LoginRequest
{
  email:string,
  password:string
}
export interface LoginResponse
{
  userId:string,
  email:string,
  token:string,
  roles:string[]
}

export interface GoogleLoginRequest{

  idToken:string
}

export interface AssignRoleRequest
{
  userId:string,
  roleId:string
}

export interface SuperAdminUpdateRequest
{
  firstName:string,
  lastName:string
}

export interface UpdateUserStatusRequest{
  isActive:boolean
}

export interface UserFilterResult
{
  id:string,
  firstName:string,
  lastName:string,
  email:string,
  role?:string,
  isActive:boolean,
  isDeleted:boolean,
}

export interface UserListResponse
{
   id:string,
  firstName:string,
  lastName:string,
  email:string,
  role:string[],
  isActive:boolean,
  isDeleted:boolean,
}

export interface UserProfileResponse
{
  id:string,
  firstName:string,
  lastName:string,
  email:string,
  role:string[],
  isActive:boolean,
}

export interface UserSearchResult
{
  id:string,
  firstName:string,
  lastName:string,
  email:string,
  role?:string,
  isActive:boolean,
  isDeleted:boolean
}

export interface UserUpdateRequest
{
  
  firstName:string,
  lastName:string
}

export interface RoleResponse
{
   id:string,
   name:string
}

export interface TrainerRequest
{
  fullName:string,
  email:string,
  password:string,
  yearsOfExperience:number,
  primarySkill:string,

}

export interface TrainerUpdateRequest
{
  id:string,
  yearsOfExperience:number,
  primarySkill:string,

}

export interface TrainerResponse
{
  id:string,
  userId:string,
  fullName:string,
  email:string,
  primarySkill:string,
  yearsOfExperience:number,
  role:string,
  createdAt:Date,
  filePath?:string
}



export interface CourseRequest
{
  title:string,
  description?:string,
  category:CourseCategory,
  price:number,
  badgeLabel?:string
  files?:FileList
}

export interface CourseResponse
{
  id:string,
  title:string,
  description?:string,
  category:CourseCategory,
  price:number,
  badgeLabel?:string,
  status:CourseStatus,
  userId:string,
  courseCreatedBy:string,
  isPublic:boolean,
  images:AppFileResponse[]
}
export interface CourseUpdateRequest
{
  id:string,
  title:string,
  description?:string,
  category:CourseCategory,
  price:number,
  badgeLabel?:string,
}

export interface CourseUpdateStatus
{
  id:string,
  status:CourseStatus
}

export interface CohortRequest
{
  courseId:string,
  name:string,
  overView?:string,
  startDate:Date,
  endDate:Date,
  durationWeeks:number,
  classesPerWeek:number,
  capacity:number
}

export interface CohortResponse
{
  id:string
  courseId:string,
  name:string,
  courseName:string,
  overview?:string,
  startDate:string,
  endDate:string,
  durationWeeks:number,
  classesPerWeek:number,
  capacity:number,
  status:CohortStatus
}

export interface CohortUpdateRequest
{
  id:string,
  name:string,
  overView?:string,
  startDate:string,
  endDate:string,
  durationWeeks:number,
  classesPerWeek:number,
  capacity:number
}

export interface CohortUpdateStatus
{
  id:string,
  status:CohortStatus
}

export interface PermissionRequest
{
  name:string,
  description:string
}

export interface PermissionResponse
{
  id:string,
  name:string,
  description:string
}

export interface PermissionUpdateRequest
{
  id:string,
  name:string,
  description:string
}

export interface RolePermissionRequest
{
   roleId:string,
   permissionIds:string[]
}

export interface RolePermissionResponse
{

   id:string,
   roleId:string,
   permissionId:string,
   roleName:string,
   permissionName:string

}

export interface RolePermissionUpdateRequest
{
   id:string,
   roleId:string,
   permissionId:string
}

export interface UserPermissionRequest
{
   userId:string,
   permissionId:string,
   isGranted:boolean
}

export interface UserPermissionResponse
{
   id:string,
   userId:string,
   userName:string,
   permissionId:string,
   permissionName:string,
   isGranted:boolean
}


export interface UserPermissionUpdateRequest
{
   id:string,
   isGranted:boolean
}

export interface AssignMultipleRolesRequest
{
   userId:string,
   roleIds:string[]
}

export interface RemoveRoleRequest
{
   userId:string,
   roleId:string
}

export interface UserRoleResponse {
    roleId: string;
    roleName: string;
}

export interface UserDetailsResponse {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    roles: UserRoleResponse[];
    isActive: boolean;
    isDeleted: boolean;
}

export interface RefreshTokenResponse
{
  userId:string,
  token:string,
  accessToken:string,
  expiry:Date
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  email: string;
  expiryTime: string;
}

export interface ResetPasswordRequest {
  email: string;
  confirmationCode: number;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordResponse {
  email: string;
}

export interface AppFileResponse
{
  id:string,
  entityid:string,
  fileType:string,
  fileId:string,
  filePath:string,
  fileName:string,
  appModule:AppModule
}

export interface CandidateResponse
{
  id:string,
  userId:string,
  fullName:string,
  email:string,
  createdAt:Date,
  filePath?:string
}