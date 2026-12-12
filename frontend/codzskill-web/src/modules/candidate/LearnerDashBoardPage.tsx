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
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem(authToken);
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "profile", label: "My Profile", icon: "👤" },
    { id: "photo", label: "Profile Photo", icon: "📷" },
    { id: "update", label: "Update Profile", icon: "⚙️" },
  ] as const;

  const activeLabel = menuItems.find(
    (item) => item.id === activeTab
  )?.label;

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-950 text-white flex-col fixed inset-y-0 left-0 z-20">

        <div className="px-7 py-7 border-b border-slate-800">
          <h1 className="text-2xl font-extrabold">
            CodzSkill<span className="text-blue-400">Labs</span>
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Learner Workspace
          </p>
        </div>

        <div className="px-5 py-7">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-slate-900 p-4 mb-4">
            <p className="text-sm font-semibold">Keep Learning!</p>
            <p className="text-xs text-slate-400 mt-1">
              Your next opportunity starts here.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-w-0">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-10 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              Learner Dashboard / {activeLabel}
            </p>
            <h2 className="text-xl font-bold text-slate-800 mt-1">
              {activeLabel}
            </h2>
          </div>

          <button
            onClick={handleLogout}
            className="md:hidden bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>

          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800">
                Learner
              </p>
              <p className="text-xs text-slate-500">
                Welcome back!
              </p>
            </div>
            <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              L
            </div>
          </div>
        </header>

        {/* Mobile Navigation */}
        <div className="md:hidden bg-white px-4 py-3 border-b flex gap-2 overflow-x-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium ${
                activeTab === item.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Page Content */}
        <div className="p-5 md:p-10 max-w-7xl mx-auto">

          {activeTab === "overview" && (
            <div className="space-y-8">

              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 md:p-10 text-white">
                <div className="relative z-10 max-w-xl">
                  <p className="text-blue-200 text-sm font-semibold uppercase tracking-wider">
                    Learner Workspace
                  </p>
                  <h1 className="text-3xl md:text-4xl font-extrabold mt-3">
                    Welcome Back!
                  </h1>
                  <p className="text-blue-100 mt-3 leading-relaxed">
                    Manage your profile, update your information
                    and continue your learning journey with CodzSkill Labs.
                  </p>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className="mt-6 bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50"
                  >
                    View My Profile →
                  </button>
                </div>
                <div className="absolute -right-10 -bottom-24 w-72 h-72 rounded-full border-[35px] border-white/10" />
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-800 mb-5">
                  Manage Your Account
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                  <button
                    onClick={() => setActiveTab("profile")}
                    className="text-left bg-white p-6 rounded-2xl border hover:border-blue-400 hover:shadow-lg transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                      👤
                    </div>
                    <h4 className="font-bold text-slate-800 mt-5">
                      My Profile
                    </h4>
                    <p className="text-sm text-slate-500 mt-2">
                      View your personal information and account details.
                    </p>
                    <p className="text-blue-600 text-sm font-semibold mt-5">
                      View Profile →
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("photo")}
                    className="text-left bg-white p-6 rounded-2xl border hover:border-purple-400 hover:shadow-lg transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
                      📷
                    </div>
                    <h4 className="font-bold text-slate-800 mt-5">
                      Profile Photo
                    </h4>
                    <p className="text-sm text-slate-500 mt-2">
                      Add, update or remove your profile picture.
                    </p>
                    <p className="text-purple-600 text-sm font-semibold mt-5">
                      Manage Photo →
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("update")}
                    className="text-left bg-white p-6 rounded-2xl border hover:border-emerald-400 hover:shadow-lg transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl">
                      ⚙️
                    </div>
                    <h4 className="font-bold text-slate-800 mt-5">
                      Update Profile
                    </h4>
                    <p className="text-sm text-slate-500 mt-2">
                      Edit your personal information.
                    </p>
                    <p className="text-emerald-600 text-sm font-semibold mt-5">
                      Edit Profile →
                    </p>
                  </button>

                </div>
              </section>

              <section className="bg-white rounded-2xl border p-6 md:p-8">
                <h3 className="text-lg font-bold text-slate-800">
                  My Learning
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Your enrolled courses and learning progress will appear here.
                </p>
                <span className="inline-block mt-4 text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
                  Coming Soon
                </span>
              </section>

            </div>
          )}

          {activeTab === "profile" && <CandidateProfile />}

          {activeTab === "photo" && <GetCandidateProfile />}

          {activeTab === "update" && <UpdateProfile />}

        </div>
      </main>
    </div>
  );
};

export default LearnerDashBoardPage;
