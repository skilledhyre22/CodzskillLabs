import type { AppModule, CohortStatus, CourseCategory, CourseStatus, EnrollmentStatus } from "../enums/Enums"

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
  bio?:string,
  designation?:string

}

export interface TrainerUpdateRequest
{
  id:string,
  yearsOfExperience:number,
  primarySkill:string,
  bio?:string,
  designation?:string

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
  bio?:string,
  designation?:string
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

export interface CohortTrainerResponse {
  cohortId: string;
  cohortName: string;
  trainerId: string | null;
  trainerName: string | null;
  trainerEmail: string | null;
  primarySkill: string | null;
  yearsOfExperience: number | null;
  designation: string | null;
  bio: string | null;
  filePath: string | null;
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
  capacity:number,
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
  status:CohortStatus,
  isPublic:boolean,
  filePath?:string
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

export interface CohortCurriculumRequest
{
    cohortId:string,
    weekNumber:string,
    title:string,
    description:string
}

export interface CohortCurriculumResponse
{
    id:string,
    weekNumber:string,
    title:string,
    description:string
}

export interface CohortCurriculumUpdateRequest
{
    id:string,
    weekNumber:string,
    title:string,
    description:string
}

export interface CohortScheduleRequest
{
  cohortId:string,
  day:string,
  title:string,
    startTime: string;
  endTime: string;
}

export interface CohortScheduleResponse
{
  id:string,
  day:string,
  title:string,
    startTime: string;
  endTime: string;
}

export interface CohortScheduleUpdateRequest
{
  id:string,
  day:string,
  title:string,
    startTime: string;
  endTime: string
}

export interface CohortProjectRequest
{
  cohortId:string,
  title:string,
  description:string,
  technologies?:string
}

export interface CohortProjectResponse
{
  id:string,
  title:string,
  description:string,
  technologies?:string
}

export interface CohortProjectUpdateRequest
{
  id:string,
  title:string,
  description:string,
  technologies?:string
}

export interface CohortFaqRequest
{
   cohortId:string,
   question:string,
   answer:string
}


export interface CohortFaqResponse
{
   id:string,
   question:string,
   answer:string
}

export interface CohortFaqUpdateRequest
{
   id:string,
   question:string,
   answer:string
}

export interface AssignTrainerResponse {
  cohortId: string;
  cohortName: string;
  trainerId: string;
  trainerName: string;
  trainerEmail: string;
  primarySkill: string;
  yearsOfExperience: number;
  designation?: string | null;
  bio?: string | null;
}

export interface AssignTrainerToCohortRequest {
  cohortId: string;
  trainerId: string;
}

export interface ChangeCohortTrainerRequest {
  cohortId: string;
  trainerId: string;
}

export interface SyllabusTopicRequest {
  title: string;
  subtopics: string[];
}

export interface SyllabusModuleRequest {
  moduleName: string;
  topics: SyllabusTopicRequest[];
}

export interface SyllabusRequest {
  courseOverview: string;
  durationWeeks: number;
  learningHours: number;
  targetAudience: string;
  prerequisites: string;
  modules: SyllabusModuleRequest[];
  weeklyStructure: string;
  capstoneProjects: string;
  careerSupport: string;
  deliveryModel: string;
  contactEmail: string;
  contactNumber: string;
  website: string;
}

export interface SyllabusResponse extends SyllabusRequest {
  id: string;
  cohortId: string;
}

export interface CohortEnrollmentRequest {
  cohortId: string;
}

export interface CohortEnrollmentCancelRequest {
  enrollmentId: string;
  cancellationReason?: string;
}

export interface CohortEnrollmentResponse {
  id: string;
  candidateId: string;
  cohortId: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
  cancelledAt?: string | null;
  cancellationReason?: string | null;
}

export interface MyCohortEnrollmentResponse {
  id: string;
  cohortId: string;
  cohortName: string;
  courseName: string;
  startDate: string;
  endDate: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
  cancelledAt?: string | null;
  cancellationReason?: string | null;
  filePath?: string | null;
}

export interface AllCohortEnrollmentResponse {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;

  courseName: string;

  cohortId: string;
  cohortName: string;

  enrollmentDate: string;
  status: EnrollmentStatus;
}

export interface AdminCohortEnrollmentDetailsResponse {
  // Enrollment Information
  id: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
  cancelledAt?: string | null;
  cancellationReason?: string | null;

  // Candidate Information
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  candidateProfileImage?: string | null;

  // Course Information
  courseId: string;
  courseName: string;

  // Cohort Information
  cohortId: string;
  cohortName: string;
  overview?: string | null;
  startDate: string;
  endDate: string;
  durationWeeks: number;
  classesPerWeek: number;
  capacity: number;

  // Trainer Information
  trainerId?: string | null;
  trainerName?: string | null;
  trainerEmail?: string | null;
  trainerProfileImage?: string | null;

  // Cohort File
  filePath?: string | null;
}
