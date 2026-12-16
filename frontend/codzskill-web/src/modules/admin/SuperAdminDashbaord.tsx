
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authToken } from "../../shared/api/axiosInstance";
import { toast } from "react-toastify";
import { getUserRole } from "../../shared/services/authService";
import { getAllCohorts } from "../../shared/services/cohortService";

// Syllabus

// Existing components
import GetAllUsers from "../../pages/superadmin/GetAllUsers";
import GetAllCourses from "../../pages/course/GetAllCourses";
import GetAllTrainers from "../../pages/trainer/GetAllTrainers";
import GetAllCohorts from "../../pages/cohort/GetAllCohorts";

// Trainer management
import AssignTrainerToCohort from "../../pages/cohort/AssignTrainerToCohort";
import ChangeCohortTrainer from "../../pages/cohort/ChangeCohortTrainer";
import RemoveTrainerFromCohort from "../../pages/cohort/RemoveTrainerFromCohort";
import GetCohortTrainer from "../../shared/components/cohort/GetCohortTrainer";

// Curriculum
import CreateCohortCurriculum from "../../pages/cohortCurriculum/CreateCohortCurriculum";
import GetAllCohortCurriculums from "../../pages/cohortCurriculum/GetAllCohortCurriculums";
import UpdateCohortCurriculum from "../../pages/cohortCurriculum/UpdateCohortCurriculum";

// Schedule
import CreateCohortSchedule from "../../pages/cohortSchedule/CreateCohortSchedule";
import GetAllCohortSchedule from "../../pages/cohortSchedule/GetAllCohortSchdeule";
import UpdateCohortSchedule from "../../pages/cohortSchedule/UpdateCohortSchedule";

// Projects
import CreateCohortProject from "../../pages/cohortProject/CreateCohortProject";
import GetAllCohortProjects from "../../pages/cohortProject/GetAllCohortProject";
import UpdateCohortProject from "../../pages/cohortProject/UpdateCohortProject";

// FAQs
import CreateCohortFaq from "../../pages/cohortFaq/CreateCohortFaq";
import GetAllCohortFaqs from "../../pages/cohortFaq/GetAllCohortFaq";
import UpdateCohortFaq from "../../pages/cohortFaq/UpdateCohortFaq";

// Permissions
import CreatePermission from "../../pages/permission/CreatePermission";
import GetAllPermissions from "../../pages/permission/GetAllPermissions";
import CreateRolePermission from "../../pages/rolePermission/CreateRolePermission";
import GetAllRolePermissions from "../../pages/rolePermission/GetAllRolePermissions";
import CreateUserPermission from "../../pages/userPermission/CreateUserPermission";
import GetAllUserPermissions from "../../pages/userPermission/GetAllUserPermissions";
import GetSyllabus from "../../pages/syallabus/GetSyallabus";

type Section =
  | "dashboard"
  | "users"
  | "applications"
  | "courses"
  | "cohorts"
  | "syllabus"
  | "curriculumCreate"
  | "curriculumGet"
  | "curriculumUpdate"
  | "scheduleCreate"
  | "scheduleGet"
  | "scheduleUpdate"
  | "projectCreate"
  | "projectGet"
  | "projectUpdate"
  | "faqCreate"
  | "faqGet"
  | "faqUpdate"
  | "assignTrainer"
  | "changeTrainer"
  | "removeTrainer"
  | "cohortTrainer"
  | "permissions"
  | "rolePermissions"
  | "userPermissions";

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const role = getUserRole();

  const [activeSection, setActiveSection] =
    useState<Section>("dashboard");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cohortMenuOpen, setCohortMenuOpen] = useState(true);

  // Cohort trainer selection
  const [cohorts, setCohorts] = useState<
    Awaited<ReturnType<typeof getAllCohorts>>["data"]
  >([]);
  const [selectedCohortId, setSelectedCohortId] = useState("");
  const [cohortLoading, setCohortLoading] = useState(false);

  useEffect(() => {
    const fetchCohorts = async () => {
      setCohortLoading(true);

      const response = await getAllCohorts();

      if (response.isSuccess) {
        setCohorts(response.data);
      }

      setCohortLoading(false);
    };

    fetchCohorts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(authToken);
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const openSection = (section: Section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  const titles: Record<Section, string> = {
    dashboard: "Dashboard",
    users: "User Management",
    applications: "Trainer Applications",
    courses: "Course Management",
    cohorts: "Cohort Management",
    syllabus: "Manage Syllabus",
    curriculumCreate: "Create Curriculum",
    curriculumGet: "Manage Curriculum",
    curriculumUpdate: "Update Curriculum",
    scheduleCreate: "Create Schedule",
    scheduleGet: "Manage Schedule",
    scheduleUpdate: "Update Schedule",
    projectCreate: "Create Project",
    projectGet: "Manage Projects",
    projectUpdate: "Update Project",
    faqCreate: "Create FAQ",
    faqGet: "Manage FAQs",
    faqUpdate: "Update FAQ",
    assignTrainer: "Assign Trainer",
    changeTrainer: "Change Trainer",
    removeTrainer: "Remove Trainer",
    cohortTrainer: "View Cohort Trainer",
    permissions: "Permission Management",
    rolePermissions: "Role Permissions",
    userPermissions: "User Permissions",
  };

  const menuItems: {
    id: Section;
    label: string;
    icon: string;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: "⌂" },
    { id: "users", label: "User Management", icon: "♙" },
    { id: "applications", label: "Trainer Applications", icon: "▤" },
    { id: "courses", label: "Course Management", icon: "▣" },
    { id: "cohorts", label: "Cohort Management", icon: "▦" },
    { id: "syllabus", label: "Manage Syllabus", icon: "▤" },
    { id: "permissions", label: "Permissions", icon: "⌑" },
    { id: "rolePermissions", label: "Role Permissions", icon: "♜" },
    { id: "userPermissions", label: "User Permissions", icon: "♧" },
  ];

  const cohortSubMenus: {
    title: string;
    items: { id: Section; label: string }[];
  }[] = [
    {
      title: "Cohort Overview",
      items: [{ id: "cohorts", label: "All Cohorts" }],
    },
    {
      title: "Curriculum",
      items: [
        { id: "curriculumCreate", label: "Create Curriculum" },
        { id: "curriculumGet", label: "Get Curriculum" },
        { id: "curriculumUpdate", label: "Update Curriculum" },
      ],
    },
    {
      title: "Projects",
      items: [
        { id: "projectCreate", label: "Create Project" },
        { id: "projectGet", label: "Get Projects" },
        { id: "projectUpdate", label: "Update Project" },
      ],
    },
    {
      title: "Schedule",
      items: [
        { id: "scheduleCreate", label: "Create Schedule" },
        { id: "scheduleGet", label: "Get Schedule" },
        { id: "scheduleUpdate", label: "Update Schedule" },
      ],
    },
    {
      title: "FAQs",
      items: [
        { id: "faqCreate", label: "Create FAQ" },
        { id: "faqGet", label: "Get FAQs" },
        { id: "faqUpdate", label: "Update FAQ" },
      ],
    },
    {
      title: "Trainer Management",
      items: [
        { id: "assignTrainer", label: "Assign Trainer" },
        { id: "changeTrainer", label: "Change Trainer" },
        { id: "removeTrainer", label: "Remove Trainer" },
        { id: "cohortTrainer", label: "View Cohort Trainer" },
      ],
    },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-800 via-indigo-700 to-violet-800 p-7 text-white shadow-xl sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
            Super Admin Workspace
          </span>

          <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome Back, Super Admin!
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            Manage your CodzSkill Labs platform, users, courses,
            cohorts, trainers and access permissions from one place.
          </p>

          <button
            onClick={() => openSection("cohorts")}
            className="mt-7 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:bg-indigo-50"
          >
            Manage Cohorts →
          </button>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[45px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-40 h-72 w-72 rounded-full bg-white/5" />
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Platform Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose a module to manage your platform.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[
            {
              id: "users" as const,
              title: "User Management",
              desc: "View and manage registered users.",
              icon: "♙",
              color: "bg-blue-50 text-blue-600",
            },
            {
              id: "applications" as const,
              title: "Trainer Applications",
              desc: "Review trainer applications and onboarding.",
              icon: "▤",
              color: "bg-amber-50 text-amber-600",
            },
            {
              id: "courses" as const,
              title: "Course Management",
              desc: "Review courses and manage approvals.",
              icon: "▣",
              color: "bg-emerald-50 text-emerald-600",
            },
            {
              id: "cohorts" as const,
              title: "Cohort Management",
              desc: "Manage curriculum, projects, schedules, FAQs and trainers.",
              icon: "▦",
              color: "bg-violet-50 text-violet-600",
            },
            {
              id: "syllabus" as const,
              title: "Manage Syllabus",
              desc: "View, create and update course syllabuses.",
              icon: "▤",
              color: "bg-orange-50 text-orange-600",
            },
            {
              id: "permissions" as const,
              title: "Permission Management",
              desc: "Create and manage permissions.",
              icon: "⌑",
              color: "bg-cyan-50 text-cyan-600",
            },
            {
              id: "rolePermissions" as const,
              title: "Role Permissions",
              desc: "Control permissions assigned to roles.",
              icon: "♜",
              color: "bg-purple-50 text-purple-600",
            },
            {
              id: "userPermissions" as const,
              title: "User Permissions",
              desc: "Manage direct user permissions.",
              icon: "♧",
              color: "bg-rose-50 text-rose-600",
            },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => openSection(item.id)}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${item.color}`}
                >
                  {item.icon}
                </div>

                <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600">
                  →
                </span>
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Quick Access
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Manage Users", "users"],
            ["Review Trainers", "applications"],
            ["Manage Courses", "courses"],
            ["Manage Cohorts", "cohorts"],
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => openSection(id as Section)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {label} →
            </button>
          ))}
        </div>
      </section>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();

      case "users":
        return <GetAllUsers />;

      case "applications":
        return <GetAllTrainers />;

      case "courses":
        return <GetAllCourses />;

      case "cohorts":
        return <GetAllCohorts />;

      // Syllabus
      case "syllabus":
        return <GetSyllabus />;

      // Curriculum
      case "curriculumCreate":
        return <CreateCohortCurriculum />;

      case "curriculumGet":
        return <GetAllCohortCurriculums />;

      case "curriculumUpdate":
        return <UpdateCohortCurriculum />;

      // Schedule
      case "scheduleCreate":
        return <CreateCohortSchedule />;

      case "scheduleGet":
        return <GetAllCohortSchedule />;

      case "scheduleUpdate":
        return <UpdateCohortSchedule />;

      // Projects
      case "projectCreate":
        return <CreateCohortProject />;

      case "projectGet":
        return <GetAllCohortProjects />;

      case "projectUpdate":
        return <UpdateCohortProject />;

      // FAQs
      case "faqCreate":
        return <CreateCohortFaq />;

      case "faqGet":
        return <GetAllCohortFaqs />;

      case "faqUpdate":
        return <UpdateCohortFaq />;

      // Trainer Management
      case "assignTrainer":
        return <AssignTrainerToCohort />;

      case "changeTrainer":
        return <ChangeCohortTrainer />;

      case "removeTrainer":
        return <RemoveTrainerFromCohort />;

      case "cohortTrainer":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                View Cohort Trainer
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select a cohort to view its assigned trainer.
              </p>
            </div>

            <div className="max-w-xl">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select Cohort
              </label>

              <select
                value={selectedCohortId}
                onChange={(e) => setSelectedCohortId(e.target.value)}
                disabled={cohortLoading}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
              >
                <option value="">
                  {cohortLoading ? "Loading cohorts..." : "Choose a cohort"}
                </option>

                {cohorts.map((cohort) => (
                  <option key={cohort.id} value={cohort.id}>
                    {cohort.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedCohortId && (
              <GetCohortTrainer cohortId={selectedCohortId} />
            )}
          </div>
        );

      // Permissions
      case "permissions":
        return (
          <div className="space-y-6">
            <CreatePermission />
            <GetAllPermissions />
          </div>
        );

      case "rolePermissions":
        return (
          <div className="space-y-6">
            <CreateRolePermission />
            <GetAllRolePermissions />
          </div>
        );

      case "userPermissions":
        return (
          <div className="space-y-6">
            <CreateUserPermission />
            <GetAllUserPermissions />
          </div>
        );

      default:
        return renderDashboard();
    }
  };

  const Sidebar = () => (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold">
          C
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">
            CodzSkill
          </h1>
          <p className="text-xs text-slate-400">
            Labs Administration
          </p>
        </div>

        <button
          onClick={() => setSidebarOpen(false)}
          className="ml-auto text-xl text-slate-400 md:hidden"
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => {
                if (item.id === "cohorts") {
                  setCohortMenuOpen(!cohortMenuOpen);
                  openSection("cohorts");
                } else {
                  openSection(item.id);
                }
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                activeSection === item.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="w-6 text-xl">
                {item.icon}
              </span>

              <span className="flex-1">
                {item.label}
              </span>

              {item.id === "cohorts" && (
                <span className="text-xs">
                  {cohortMenuOpen ? "⌃" : "⌄"}
                </span>
              )}
            </button>

            {item.id === "cohorts" && cohortMenuOpen && (
              <div className="ml-5 mt-3 space-y-4 border-l border-slate-700 pl-4">
                {cohortSubMenus.map((group) => (
                  <div key={group.title}>
                    <p className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {group.title}
                    </p>

                    {group.items.map((subItem) => (
                      <button
                        key={subItem.id}
                        onClick={() => openSection(subItem.id)}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition ${
                          activeSection === subItem.id
                            ? "bg-indigo-500/20 font-semibold text-indigo-300"
                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                      >
                        {subItem.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-slate-800 p-5">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold">
            SA
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Super Admin
            </p>
            <p className="text-xs text-slate-400">
              {role}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mb-2 w-full rounded-lg px-4 py-3 text-left text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          ← Back to Home
        </button>

        <button
          onClick={handleLogout}
          className="w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
        >
          ↪ Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 md:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-black/50"
            aria-label="Close navigation"
          />

          <aside className="relative h-full w-72 max-w-[85%] shadow-2xl">
            <Sidebar />
          </aside>
        </div>
      )}

      <div className="min-h-screen md:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl border border-slate-200 p-2 text-slate-700 md:hidden"
                aria-label="Open sidebar"
              >
                ☰
              </button>

              <div>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {titles[activeSection]}
                </h2>

                <p className="hidden text-xs text-slate-500 sm:block">
                  Manage your platform from one place
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 sm:inline-flex">
                {role}
              </span>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                SA
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto min-h-[calc(100vh-80px)] max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          {renderContent()}

          <footer className="mt-12 border-t border-slate-200 py-6 text-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} CodzSkill Labs. All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
