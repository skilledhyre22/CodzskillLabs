
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authToken } from "../../shared/api/axiosInstance";
import { getUserRole } from "../../shared/services/authService";

import GetTrainerProfile from "../../pages/trainer/GetTrainerProfile";
import GetTrainerCourses from "../../pages/trainer/GetTrainerCourses";
import GetApprovedCohorts from "../../pages/trainer/GetApprovedCohorts";

const TrainerDashboard = () => {
  const navigate = useNavigate();
  const role = getUserRole();

  const handleLogout = () => {
    localStorage.removeItem(authToken);
    toast.success("LoggedOut Successfully");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-slate-950 text-white">

          <div className="flex items-center gap-3 border-b border-slate-800 px-7 py-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-black">
              C
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide">
                CodzSkill
              </h1>
              <p className="text-xs text-slate-400">
                Labs · Trainer Portal
              </p>
            </div>
          </div>

          <div className="px-5 py-7">
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
              Workspace
            </p>

            <nav className="space-y-2">

              <a href="#overview" className="flex items-center gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">
                <span>▦</span>
                Dashboard
              </a>

              <a href="#profile" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white">
                <span>◉</span>
                My Profile
              </a>

              <a href="#courses" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white">
                <span>▤</span>
                My Courses
              </a>

              <a href="#cohorts" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white">
                <span>▣</span>
                Published Cohorts
              </a>

            </nav>
          </div>

          <div className="mt-auto border-t border-slate-800 p-5">

            <div className="mb-4 rounded-xl bg-slate-900 p-4">
              <p className="text-xs text-slate-400">Logged in as</p>
              <p className="mt-1 font-semibold">{role}</p>
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
            >
              <span>↪</span>
              Logout
            </button>

          </div>
        </aside>

        {/* Main Content */}
        <div className="min-w-0 flex-1">

          {/* Top Header */}
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Trainer Workspace
                </p>
                <h2 className="text-xl font-bold text-slate-900">
                  Dashboard
                </h2>
              </div>

              <div className="flex items-center gap-3">

                <button
                  onClick={() => navigate("/")}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Home
                </button>

                <button
                  onClick={() => navigate("/create-course")}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                  + Create Course
                </button>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 lg:hidden"
                >
                  Logout
                </button>

              </div>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex gap-2 overflow-x-auto border-t border-slate-100 px-5 py-3 lg:hidden">
              <a href="#overview" className="whitespace-nowrap rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">Dashboard</a>
              <a href="#profile" className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">My Profile</a>
              <a href="#courses" className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Courses</a>
              <a href="#cohorts" className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Cohorts</a>
            </nav>
          </header>

          <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8">

            {/* Overview Banner */}
            <section id="overview" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-7 shadow-xl sm:p-10">

              <div className="relative z-10 max-w-2xl">

                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-100">
                  ✦ TRAINER WORKSPACE
                </span>

                <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Welcome back, {role}!
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                  Your knowledge can shape someone's future.
                  Manage your courses, organize cohorts and keep
                  your trainer profile up to date.
                </p>

                <button
                  onClick={() => navigate("/create-course")}
                  className="mt-7 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  + Create New Course
                </button>

              </div>

              <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/5" />

              <div className="pointer-events-none absolute bottom-8 right-10 hidden text-8xl opacity-20 xl:block">
                🎓
              </div>

            </section>

            {/* Overview Cards */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              <a href="#profile" className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                    👤
                  </div>
                  <span className="text-xs font-semibold text-violet-600">PROFILE</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">My Profile</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Manage your information and profile photo.
                </p>
                <p className="mt-5 text-sm font-semibold text-violet-600 group-hover:underline">
                  View Profile →
                </p>
              </a>

              <a href="#courses" className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                    📚
                  </div>
                  <span className="text-xs font-semibold text-blue-600">COURSES</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">My Courses</h3>
                <p className="mt-2 text-sm text-slate-500">
                  View and manage your created courses.
                </p>
                <p className="mt-5 text-sm font-semibold text-blue-600 group-hover:underline">
                  View Courses →
                </p>
              </a>

              <a href="#cohorts" className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 xl:col-span-1">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl">
                    🎯
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">COHORTS</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">Published Cohorts</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Explore your published learning cohorts.
                </p>
                <p className="mt-5 text-sm font-semibold text-emerald-600 group-hover:underline">
                  View Cohorts →
                </p>
              </a>

            </section>

            {/* My Profile */}
            <section id="profile" className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    My Profile
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your personal trainer information.
                  </p>
                </div>

                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                  Profile Management
                </span>
              </div>

              <div className="p-4 sm:p-7">
                <GetTrainerProfile />
              </div>

            </section>

            {/* My Courses */}
            <section id="courses" className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    My Courses
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    View and manage your courses.
                  </p>
                </div>

                <button
                  onClick={() => navigate("/create-course")}
                  className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  + New Course
                </button>

              </div>

              <div className="p-5 sm:p-7">
                <GetTrainerCourses />
              </div>

            </section>

            {/* Published Cohorts */}
            <section id="cohorts" className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    My Published Cohorts
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    View your approved and published cohorts.
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  Cohort Management
                </span>

              </div>

              <div className="p-5 sm:p-7">
                <GetApprovedCohorts />
              </div>

            </section>

            {/* Footer */}
            <footer className="border-t border-slate-200 py-7 text-center">
              <p className="text-sm font-semibold text-slate-600">
                CodzSkill Labs
              </p>
              <p className="mt-1 text-xs text-slate-400">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </footer>

          </main>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;
