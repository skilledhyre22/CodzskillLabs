
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RegisterPage from "./modules/auth/RegistrationPage";
import { LoginPage } from "./modules/auth/LoginPage";
import LearnerDashBoardPage from "./modules/candidate/LearnerDashBoardPage";
import CandidateProfile from "./modules/candidate/CandidateProfile";
import UpdateProfile from "./modules/candidate/UpdateProfile";
import SuperAdminDashboard from "./modules/admin/SuperAdminDashbaord";
import ViewUserDetails from "./pages/superadmin/ViewUserDetails";
import UpdateUser from "./pages/superadmin/UpdateUser";
import GetAllUsers from "./pages/superadmin/GetAllUsers";
import TrainerApply from "./pages/trainer/TrainerApply";
import CreateCourse from "./pages/course/CreateCourse";
import GetAllCourses from "./pages/course/GetAllCourses";
import GetCourseDetails from "./pages/course/GetCourseDetails";
import UpdateCourse from "./pages/course/UpdateCourse";
import UpdateCourseStatus from "./pages/course/UpdateCourseStatus";
import TrainerDashboard from "./modules/trainer/TrainerDashBoardPage";
import GetAllTrainers from "./pages/trainer/GetAllTrainers";
import GetTrainerDetails from "./pages/trainer/GetTrainerDetails";
import UpdateTrainerDetails from "./pages/trainer/UpdateTrainerDetails";
import CreateCohort from "./pages/cohort/CreateCohort";
import UpdateCohort from "./pages/cohort/UpdateCohort";
import GetCohortDetails from "./pages/cohort/GetCohortDetails";
import CohortByCourse from "./pages/cohort/CohortByCourse";
import GetAllCohorts from "./pages/cohort/GetAllCohorts";
import CreatePermission from "./pages/permission/CreatePermission";
import GetAllPermissions from "./pages/permission/GetAllPermissions";
import UpdatePermission from "./pages/permission/UpdatePermission";
import CreateRolePermission from "./pages/rolePermission/CreateRolePermission";
import UpdateRolePermission from "./pages/rolePermission/UpdateRolePermission";
import GetAllRolePermissions from "./pages/rolePermission/GetAllRolePermissions";
import CreateUserPermission from "./pages/userPermission/CreateUserPermission";
import UpdateUserPermission from "./pages/userPermission/UpdateUserPermission";
import GetAllUserPermissions from "./pages/userPermission/GetAllUserPermissions";
import ForgotPasswordPage from "./modules/auth/ForgotPassword";
import ResetPasswordPage from "./modules/auth/ResetPassword";
import GetTrainerProfile from "./pages/trainer/GetTrainerProfile";
import GetCandidateProfile from "./pages/candidate/GetCandidateProfile";
import GetCourses from "./shared/components/course/GetPublicCourses";
import JoinPage from "./shared/components/JoinPage.tsx/JoinPage";
import DashboardLayout from "./shared/layouts/DashboardLayout";
import { PublicLayout } from "./shared/layouts/PublicLayout";
import CreateCohortCurriculum from "./pages/cohortCurriculum/CreateCohortCurriculum";
import GetAllCohortCurriculums from "./pages/cohortCurriculum/GetAllCohortCurriculums";
import UpdateCohortCurriculum from "./pages/cohortCurriculum/UpdateCohortCurriculum";
import CreateCohortSchedule from "./pages/cohortSchedule/CreateCohortSchedule";
import GetAllCohortSchedule from "./pages/cohortSchedule/GetAllCohortSchdeule";
import UpdateCohortSchedule from "./pages/cohortSchedule/UpdateCohortSchedule";
import CreateCohortProject from "./pages/cohortProject/CreateCohortProject";
import GetAllCohortProjects from "./pages/cohortProject/GetAllCohortProject";
import UpdateCohortProject from "./pages/cohortProject/UpdateCohortProject";
import CreateCohortFaq from "./pages/cohortFaq/CreateCohortFaq";
import GetAllCohortFaqs from "./pages/cohortFaq/GetAllCohortFaq";
import UpdateCohortFaq from "./pages/cohortFaq/UpdateCohortFaq";
import GetPublicCourses from "./shared/components/course/GetPublicCourses";
import CreateSyllabus from "./pages/syallabus/CreateSyallabus";
import GetSyllabus from "./pages/syallabus/GetSyallabus";
import UpdateSyllabus from "./pages/syallabus/UpdateSyallabus";
import GetCohortTrainer from "./shared/components/cohort/GetCohortTrainer";
import AssignTrainerToCohort from "./pages/cohort/AssignTrainerToCohort";
import ChangeCohortTrainer from "./pages/cohort/ChangeCohortTrainer";
import RemoveTrainerFromCohort from "./pages/cohort/RemoveTrainerFromCohort";
import GetPublicCohorts from "./shared/components/cohort/GetPublicCohorts";

export const App: React.FC = () => {
  return (
   
  <BrowserRouter>
    <Routes>

      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<GetCourses />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/community" element={<JoinPage />} />
        <Route path="/trainer-apply" element={<TrainerApply />} />
        <Route path="/get-course" element={<GetPublicCourses />} />
      </Route>

      {/* Dashboard Pages */}
      <Route element={<DashboardLayout />}>
        <Route path="/candidate-profile" element={<CandidateProfile />} />
        <Route path="/update-candidate-profile" element={<UpdateProfile />} />
        <Route path="/learner-dashboardPage" element={<LearnerDashBoardPage />} />
        <Route path="/superadmin-dashboardPage" element={<SuperAdminDashboard />} />
        <Route path="/trainer-dashboardPage" element={<TrainerDashboard />} />

        <Route path="/get-all-users" element={<GetAllUsers />} />
        <Route path="/user/:id" element={<ViewUserDetails />} />
        <Route path="/update-user/:id" element={<UpdateUser />} />

        <Route path="/trainer-profile" element={<GetTrainerProfile />} />
        <Route path="/get-all-trainers" element={<GetAllTrainers />} />
        <Route path="/trainer/:id" element={<GetTrainerDetails />} />
        <Route path="/update-trainer-details/:id" element={<UpdateTrainerDetails />} />

        <Route path="/create-course" element={<CreateCourse />} />
        <Route path="/get-all-courses" element={<GetAllCourses />} />
        <Route path="/course/:id" element={<GetCourseDetails />} />
        <Route path="/update-course/:id" element={<UpdateCourse />} />
        <Route path="/update-course-status/:id" element={<UpdateCourseStatus />} />

        <Route path="/add-cohort" element={<CreateCohort />} />
        <Route path="/all-cohorts" element={<GetAllCohorts />} />
        <Route path="/update-cohort/:id" element={<UpdateCohort />} />
        <Route path="/cohort/:id" element={<GetCohortDetails />} />
        <Route path="/cohort-by-course/:id" element={<CohortByCourse />} />

        <Route path="/create-permission" element={<CreatePermission />} />
        <Route path="/get-permissions" element={<GetAllPermissions />} />
        <Route path="/update-permission/:id" element={<UpdatePermission />} />

        <Route path="/create-role-permission" element={<CreateRolePermission />} />
        <Route path="/update-role-permission/:id" element={<UpdateRolePermission />} />
        <Route path="/get-role-permissions" element={<GetAllRolePermissions />} />

        <Route path="/create-user-permission" element={<CreateUserPermission />} />
        <Route path="/update-user-permission/:id" element={<UpdateUserPermission />} />
        <Route path="/get-user-permission" element={<GetAllUserPermissions />} />

        <Route path="/get-candidate-profile" element={<GetCandidateProfile />} />
       
        {/* Cohort Curriculum */}
      <Route path="/create-cohort-curriculum" element={<CreateCohortCurriculum />} />
      <Route path="/cohort-curriculums" element={<GetAllCohortCurriculums />} />
      <Route path="/update-cohort-curriculum/:id" element={<UpdateCohortCurriculum />} />

      {/* Cohort Schedule */}
      <Route path="/create-cohort-schedule" element={<CreateCohortSchedule />} />
      <Route path="/cohort-schedules" element={<GetAllCohortSchedule />} />
      <Route path="/update-cohort-schedule/:id" element={<UpdateCohortSchedule />} />

      {/* Cohort Project */}
      <Route path="/create-cohort-project" element={<CreateCohortProject />} />
      <Route path="/cohort-projects" element={<GetAllCohortProjects />} />
      <Route path="/update-cohort-project/:id" element={<UpdateCohortProject />} />

      {/* Cohort FAQ */}
      <Route path="/create-cohort-faq" element={<CreateCohortFaq />} />
      <Route path="/cohort-faqs" element={<GetAllCohortFaqs />} />
      <Route path="/update-cohort-faq/:id" element={<UpdateCohortFaq />} />

      <Route
  path="/create-syallabus"
  element={<CreateSyllabus />}
/>

<Route
  path="/syallabus"
  element={<GetSyllabus />}
/>

<Route
  path="/update-syallabus/:id"
  element={<UpdateSyllabus />}
/>

<Route
  path="/cohort-trainer/:cohortId"
  element={<GetCohortTrainer />}
/>

<Route
  path="/assign-trainer-to-cohort"
  element={<AssignTrainerToCohort />}
/>

{/* Change Cohort Trainer */}
<Route
  path="/change-cohort-trainer"
  element={<ChangeCohortTrainer />}
/>

{/* Remove Cohort Trainer */}
<Route
  path="/remove-cohort-trainer"
  element={<RemoveTrainerFromCohort />}
/>

<Route
  path="/public-cohorts/:id"
  element={<GetPublicCohorts />}
/>
      </Route>

    </Routes>
  </BrowserRouter>
  );
};

export default App;
