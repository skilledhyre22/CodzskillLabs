
// import React from 'react';
// import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { BrowserRouter, Route, Routes } from "react-router-dom"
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


// // import { AuthProvider } from './app/providers/AuthProvider';

// import { PublicLayout } from './shared/layouts/PublicLayout';

// import { LandingPage } from './pages/LandingPage';

// import { ExploreCoursesPage } from './modules/courses/ExploreCoursesPage';
// import { CohortDetailsPage } from './modules/courses/CohortDetailsPage';

// import { CorporateTrainingPage } from './modules/corporate/CorporateTraining';

// import { JoinPage } from './modules/auth/JoinPage';
// import { RegisterPage } from './modules/auth/RegistrationPage';
// import { LoginPage } from './modules/auth/LoginPage';

// import { LearnerDashboardPage } from './modules/candidate/LearnerDashBoardPage';
// import { TrainerDashboardPage } from './modules/trainer/TrainerDashBoardPage';

// import { LiveClassPage } from './modules/live-sessions/LiveClassPage';

export const App: React.FC = () => {
  return (
    // // <AuthProvider>
    //   <BrowserRouter>
          <>
           <BrowserRouter>
           <Routes>
            <Route path="/register" element={<RegisterPage/>}></Route>
            <Route path="/login" element={<LoginPage/>}></Route>
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/candidate-profile" element={<CandidateProfile/>}></Route>
            <Route path="/update-candidate-profile" element={<UpdateProfile/>}></Route>
            <Route path="/learner-dashboardPage" element={<LearnerDashBoardPage/>}></Route>
            <Route path="/superadmin-dashboardPage" element={<SuperAdminDashboard/>}></Route>
          {/* <Route path="/unauthorized" element={<Unauthorized />} /> */}

<Route
  path="/trainer-dashboardPage"
  element={
    
      <TrainerDashboard />
    
  }
/>
<Route/>
            <Route path="/get-all-users" element={<GetAllUsers/>}></Route>
            <Route path="/user/:id" element={<ViewUserDetails/>}></Route>
            <Route path="/update-user/:id" element={<UpdateUser/>}></Route>
            <Route path="/trainer-apply" element={<TrainerApply/>}></Route>
            <Route path="/trainer-profile" element={<GetTrainerProfile/>}></Route>
            <Route path="/get-all-trainers" element={<GetAllTrainers/>}></Route>
            <Route path="/trainer/:id" element={<GetTrainerDetails/>}></Route>
            <Route path="/update-trainer-details/:id" element={<UpdateTrainerDetails/>}></Route>
            <Route path="/create-course" element={<CreateCourse/>}></Route>
            <Route path="/get-all-courses" element={<GetAllCourses/>}></Route>
            <Route path="/course/:id" element={<GetCourseDetails/>}></Route>
            <Route path="/update-course/:id" element={<UpdateCourse/>}></Route>
            <Route path="/update-course-status/:id" element={<UpdateCourseStatus/>}></Route>

            <Route path="/add-cohort" element={<CreateCohort/>}></Route>
            <Route path="/all-cohorts" element={<GetAllCohorts/>}></Route>
            <Route path="/update-cohort/:id" element={<UpdateCohort/>}></Route>
            <Route path="/cohort/:id" element={<GetCohortDetails/>}></Route>
            <Route path="/cohort-by-course/:id" element={<CohortByCourse/>}></Route>
            <Route path="/create-permission" element={<CreatePermission/>}></Route>
            <Route path="/get-permissions" element={<GetAllPermissions/>}></Route>
            <Route path="/update-permission/:id" element={<UpdatePermission/>}></Route>
            <Route path="/create-role-permission" element={<CreateRolePermission/>}></Route>
            <Route path="/update-role-permission/:id" element={<UpdateRolePermission/>}></Route>
            <Route path="/get-role-permissions" element={<GetAllRolePermissions/>}></Route>
            <Route path="/create-user-permission" element={<CreateUserPermission/>}></Route>
            <Route path="/update-user-permission/:id" element={<UpdateUserPermission/>}></Route>
            <Route path="/get-user-permission" element={<GetAllUserPermissions/>}></Route>
            <Route path="/candidate-profile" element={<GetCandidateProfile/>}></Route>
            

           </Routes>
          </BrowserRouter>
          </> 

    //     <Routes>
    //       {/* Dark-header public landing route */}
    //       <Route element={<PublicLayout navbarVariant="dark" />}>
    //         <Route path="/" element={<LandingPage />} />
    //         <Route path="/courses" element={<ExploreCoursesPage />} />
    //       </Route>

    //       {/* Light-header public routes matching screenshot */}
    //       <Route element={<PublicLayout navbarVariant="light" />}>
    //         <Route path="/cohorts/:slug" element={<CohortDetailsPage />} />
    //         <Route path="/corporate" element={<CorporateTrainingPage />} />
    //         <Route path="/join" element={<JoinPage />} />
    //         <Route path="/register" element={<RegisterPage />} />
    //         <Route path="/login" element={<LoginPage />} />
    //       </Route>

    //       {/* Dedicated Dashboard & Live Classroom experiences */}
    //       <Route path="/learner/dashboard" element={<LearnerDashboardPage />} />
    //       <Route path="/trainer/dashboard" element={<TrainerDashboardPage />} />
    //       <Route path="/live-class" element={<LiveClassPage />} />

    //       {/* Fallback */}
    //       <Route path="*" element={<Navigate to="/" replace />} />
    //     </Routes>
    //   </BrowserRouter>
    // // </AuthProvider>
 
  );
};

export default App;
