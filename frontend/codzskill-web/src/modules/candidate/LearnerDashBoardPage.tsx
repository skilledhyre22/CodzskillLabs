
import { useState } from "react";
import CandidateProfile from "./CandidateProfile";
import UpdateProfile from "./UpdateProfile";
import { authToken } from "../../shared/api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import GetCandidateProfile from "../../pages/candidate/GetCandidateProfile";

type TabType = "overview" | "profile" | "photo" | "update";

const LearnerDashBoardPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem(authToken);
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const menuItems: {
    id: TabType;
    label: string;
    icon: string;
  }[] = [
    { id: "overview", label: "Overview", icon: "⌂" },
    { id: "profile", label: "My Profile", icon: "♙" },
    { id: "photo", label: "Profile Photo", icon: "▧" },
    { id: "update", label: "Update Profile", icon: "⚙" },
  ];

  const activeLabel =
    menuItems.find((item) => item.id === activeTab)?.label ?? "Dashboard";

  const openTab = (tab: TabType) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Sidebar = () => (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      {/* Brand */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl font-black shadow-lg shadow-blue-950">
          C
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-wide">
            CodzSkill
          </h1>
          <p className="text-xs text-slate-400">Labs · Learner Portal</p>
        </div>

        <button
          onClick={() => setSidebarOpen(false)}
          className="ml-auto rounded-lg p-2 text-xl text-slate-400 hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-5 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Learning Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => openTab(item.id)}
              className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center text-xl">
                {item.icon}
              </span>

              <span className="flex-1">{item.label}</span>

              <span className="text-slate-400 opacity-0 transition group-hover:opacity-100">
                →
              </span>
            </button>
          ))}
        </nav>

        {/* Learning encouragement */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-indigo-500/10 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-2xl">
            🎓
          </div>

          <h3 className="mt-4 font-bold text-white">
            Keep Learning!
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-400">
            Every new skill brings you one step closer to your goals.
            Keep learning and growing with CodzSkill Labs.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-xs font-bold text-blue-300 transition hover:text-white"
          >
            Explore Courses →
          </button>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-white/10 p-5">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold">
            L
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="truncate text-sm font-semibold text-white">
              Learner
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
            aria-label="Close navigation"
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
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-xs">
                  Learner Workspace
                </p>

                <h2 className="truncate text-lg font-extrabold text-slate-900 sm:text-xl">
                  {activeLabel}
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:inline-flex">
                ● Learner Portal
              </span>

              <button
                onClick={() => navigate("/")}
                className="hidden rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:block"
              >
                Explore Courses
              </button>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100 sm:hidden"
              >
                Logout
              </button>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 sm:flex">
                L
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[1600px] space-y-8 px-4 py-6 sm:px-7 sm:py-8 lg:px-9">

          {activeTab === "overview" && (
            <>
              {/* Welcome Banner */}
              <section className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-800 p-6 shadow-xl shadow-blue-950/10 sm:p-9 lg:p-11">
                <div className="relative z-10 max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-blue-100 sm:text-xs">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    LEARNER WORKSPACE
                  </span>

                  <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Welcome Back!
                    <span className="block text-blue-200">
                      Your Journey Starts Here.
                    </span>
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                    Manage your profile, explore your learning journey
                    and build the skills that move your career forward
                    with CodzSkill Labs.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => openTab("profile")}
                      className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
                    >
                      View My Profile →
                    </button>

                    <button
                      onClick={() => navigate("/")}
                      className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                      Explore Courses
                    </button>
                  </div>
                </div>

                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10 sm:h-96 sm:w-96" />

                <div className="pointer-events-none absolute -bottom-36 right-24 h-72 w-72 rounded-full bg-white/5" />

                <div className="pointer-events-none absolute bottom-8 right-10 hidden text-8xl opacity-20 xl:block">
                  🎓
                </div>
              </section>

              {/* Management Cards */}
              <section>
                <div className="mb-5">
                  <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Manage Your Account
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Everything you need to manage your learner account.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    {
                      id: "profile" as const,
                      title: "My Profile",
                      description:
                        "View your personal information and account details.",
                      icon: "👤",
                      color: "bg-blue-50 text-blue-600",
                    },
                    {
                      id: "photo" as const,
                      title: "Profile Photo",
                      description:
                        "Add, update or remove your profile picture.",
                      icon: "📷",
                      color: "bg-violet-50 text-violet-600",
                    },
                    {
                      id: "update" as const,
                      title: "Update Profile",
                      description:
                        "Keep your personal and professional details updated.",
                      icon: "⚙️",
                      color: "bg-emerald-50 text-emerald-600",
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => openTab(item.id)}
                      className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${item.color}`}
                        >
                          {item.icon}
                        </div>

                        <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600">
                          →
                        </span>
                      </div>

                      <h3 className="mt-5 font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>

                      <p className="mt-5 text-sm font-bold text-blue-600">
                        Open Section →
                      </p>
                    </button>
                  ))}
                </div>
              </section>

              {/* My Learning */}
              <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-6 py-6 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                      📚
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        My Learning
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Your learning journey starts here.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                      🎯
                    </div>

                    <h4 className="mt-5 font-bold text-slate-800">
                      Your Learning Space
                    </h4>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                      Your enrolled courses, live classes, assignments
                      and learning progress will appear here.
                    </p>

                    <span className="mt-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-700">
                      Learning Modules Coming Soon
                    </span>

                    <div>
                      <button
                        onClick={() => navigate("/")}
                        className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        Explore Courses →
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* Profile */}
          {activeTab === "profile" && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    👤
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      My Profile
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      View your personal information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-0 p-4 sm:p-7">
                <CandidateProfile />
              </div>
            </section>
          )}

          {/* Profile Photo */}
          {activeTab === "photo" && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-xl">
                    📷
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Profile Photo
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Manage your profile picture.
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-0 p-4 sm:p-7">
                <GetCandidateProfile />
              </div>
            </section>
          )}

          {/* Update Profile */}
          {activeTab === "update" && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl">
                    ⚙️
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Update Profile
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Update your personal details.
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-0 p-4 sm:p-7">
                <UpdateProfile />
              </div>
            </section>
          )}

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

export default LearnerDashBoardPage;
