
import { useState } from "react";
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

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem(authToken);
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const navigationItems = [
    { label: "Dashboard", href: "#overview", icon: "⌂" },
    { label: "My Profile", href: "#profile", icon: "◉" },
    { label: "My Courses", href: "#courses", icon: "▤" },
    { label: "Published Cohorts", href: "#cohorts", icon: "▦" },
  ];

  const Sidebar = () => (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      {/* Brand */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-black shadow-lg shadow-indigo-950">
          C
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-wide">
            CodzSkill
          </h1>
          <p className="text-xs text-slate-400">
            Labs · Trainer Portal
          </p>
        </div>

        <button
          onClick={() => setSidebarOpen(false)}
          className="ml-auto rounded-lg p-2 text-xl text-slate-400 hover:bg-white/10 lg:hidden"
          aria-label="Close navigation"
        >
          ×
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-5 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigationItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
                index === 0
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center text-lg">
                {item.icon}
              </span>

              <span className="flex-1">{item.label}</span>

              <span className="text-slate-500 opacity-0 transition group-hover:opacity-100">
                →
              </span>
            </a>
          ))}
        </nav>

        {/* Help Card */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-xl">
            🎓
          </div>

          <h3 className="mt-4 font-bold text-white">
            Keep Inspiring!
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-400">
            Your knowledge can shape someone's future. Keep sharing and
            building great learning experiences.
          </p>

          <button
            onClick={() => {
              setSidebarOpen(false);
              navigate("/create-course");
            }}
            className="mt-4 text-xs font-bold text-indigo-300 transition hover:text-white"
          >
            Create a course →
          </button>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-white/10 p-5">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-bold">
            T
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="truncate text-sm font-semibold text-white">
              {role}
            </p>
          </div>

          <span className="ml-auto h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
        >
          <span className="text-lg">↪</span>
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            aria-label="Close sidebar"
          />

          <aside className="relative h-full w-72 max-w-[85%] shadow-2xl">
            <Sidebar />
          </aside>
        </div>
      )}

      {/* Main Layout */}
      <div className="min-h-screen lg:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
          <div className="flex min-h-[76px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl border border-slate-200 bg-white p-2.5 text-lg text-slate-700 shadow-sm transition hover:bg-slate-50 lg:hidden"
                aria-label="Open navigation"
              >
                ☰
              </button>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 sm:text-xs">
                  Trainer Workspace
                </p>

                <h2 className="truncate text-lg font-extrabold text-slate-900 sm:text-xl">
                  Dashboard
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:inline-flex">
                ● Trainer Portal
              </span>

              <button
                onClick={() => navigate("/")}
                className="hidden rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:block"
              >
                Home
              </button>

              <button
                onClick={() => navigate("/create-course")}
                className="rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 sm:px-5 sm:text-sm"
              >
                + <span className="hidden sm:inline">Create Course</span>
                <span className="sm:hidden">Create</span>
              </button>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100 sm:hidden"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[1600px] space-y-8 px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          {/* Welcome Banner */}
          <section
            id="overview"
            className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-800 via-indigo-700 to-violet-800 p-6 shadow-xl shadow-indigo-950/10 sm:p-9 lg:p-11"
          >
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-indigo-100 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                TRAINER WORKSPACE
              </span>

              <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Welcome Back,
                <span className="block text-indigo-200">
                  {role || "Trainer"}!
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                Your knowledge can shape someone's future. Manage your
                courses, organize cohorts and keep your trainer profile
                up to date from one place.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/create-course")}
                  className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  + Create New Course
                </button>

                <a
                  href="#profile"
                  className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  View My Profile →
                </a>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10 sm:h-96 sm:w-96" />

            <div className="pointer-events-none absolute -bottom-36 right-24 h-72 w-72 rounded-full bg-white/5" />

            <div className="pointer-events-none absolute bottom-8 right-10 hidden text-8xl opacity-20 xl:block">
              🎓
            </div>
          </section>

          {/* Overview Heading */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Your Workspace
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Everything you need to manage your trainer activities.
              </p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <a
                href="#profile"
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl">
                    👤
                  </div>

                  <span className="text-xs font-bold text-violet-600">
                    PROFILE
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  My Profile
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Manage your personal information, professional details
                  and profile photo.
                </p>

                <p className="mt-5 text-sm font-bold text-violet-600 transition group-hover:translate-x-1">
                  View Profile →
                </p>
              </a>

              <a
                href="#courses"
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                    📚
                  </div>

                  <span className="text-xs font-bold text-blue-600">
                    COURSES
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  My Courses
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  View and manage your created courses and learning
                  content.
                </p>

                <p className="mt-5 text-sm font-bold text-blue-600 transition group-hover:translate-x-1">
                  View Courses →
                </p>
              </a>

              <a
                href="#cohorts"
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:col-span-2 xl:col-span-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                    🎯
                  </div>

                  <span className="text-xs font-bold text-emerald-600">
                    COHORTS
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Published Cohorts
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Explore your approved and published learning cohorts.
                </p>

                <p className="mt-5 text-sm font-bold text-emerald-600 transition group-hover:translate-x-1">
                  View Cohorts →
                </p>
              </a>
            </div>
          </section>

          {/* Profile Section */}
          <section
            id="profile"
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-lg">
                    👤
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    My Profile
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  Your personal and professional trainer information.
                </p>
              </div>

              <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                Profile Management
              </span>
            </div>

            <div className="min-w-0 p-4 sm:p-7">
              <GetTrainerProfile />
            </div>
          </section>

          {/* Courses Section */}
          <section
            id="courses"
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-lg">
                    📚
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    My Courses
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  View and manage your courses.
                </p>
              </div>

              <button
                onClick={() => navigate("/create-course")}
                className="rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 sm:text-sm"
              >
                + New Course
              </button>
            </div>

            <div className="min-w-0 p-4 sm:p-7">
              <GetTrainerCourses />
            </div>
          </section>

          {/* Cohorts Section */}
          <section
            id="cohorts"
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-lg">
                    🎯
                  </span>

                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    My Published Cohorts
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  View your approved and published cohorts.
                </p>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                Cohort Management
              </span>
            </div>

            <div className="min-w-0 p-4 sm:p-7">
              <GetApprovedCohorts />
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-200 py-7 text-center">
            <p className="text-sm font-bold text-slate-600">
              CodzSkill Labs
            </p>

            <p className="mt-1 text-xs text-slate-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default TrainerDashboard;
