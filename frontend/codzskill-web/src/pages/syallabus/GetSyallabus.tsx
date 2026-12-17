
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  Users,
  GraduationCap,
  Layers3,
  Download,
  Pencil,
  Trash2,
  Plus,
  Mail,
  Phone,
  Globe,
  BriefcaseBusiness,
  Target,
  FileText,
  BookMarked,
} from "lucide-react";

import type {
  CohortResponse,
  SyllabusResponse,
} from "../../shared/types";

import { getAllCohorts } from "../../shared/services/cohortService";

import {
  deleteSyllabus,
  getSyllabus,
} from "../../shared/services/syallabusService";

import { DownloadSyllabusFile } from "./DownloadSyallabus";

const GetSyllabus = () => {
  const navigate = useNavigate();

  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [selectedCohortId, setSelectedCohortId] = useState("");
  const [syllabus, setSyllabus] = useState<SyllabusResponse | null>(null);

  const [isLoadingCohorts, setIsLoadingCohorts] = useState(false);
  const [isLoadingSyllabus, setIsLoadingSyllabus] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // FETCH ALL COHORTS
  const fetchAllCohorts = async () => {
    setIsLoadingCohorts(true);

    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data ?? []);
    } else {
      toast.error(response.problemDetails?.title || "Unable to load cohorts.");
    }

    setIsLoadingCohorts(false);
  };

  // FETCH SYLLABUS
  const fetchSyllabus = async (cohortId: string) => {
    setIsLoadingSyllabus(true);
    setSyllabus(null);

    const response = await getSyllabus(cohortId);

    if (response.isSuccess) {
      setSyllabus(response.data);
    } else {
      setSyllabus(null);
      toast.error(response.problemDetails?.title || "Syllabus not found.");
    }

    setIsLoadingSyllabus(false);
  };

  // DELETE SYLLABUS
  const DeleteSyallabus = async (cohortId: string) => {
    if (!window.confirm("Are you sure you want to delete this syllabus?")) {
      return;
    }

    setIsDeleting(true);

    const response = await deleteSyllabus(cohortId);

    if (response.isSuccess) {
      toast.success(response.message || "Syllabus deleted successfully.");
      setSyllabus(null);
      setSelectedCohortId("");
    } else {
      toast.error(response.problemDetails?.title || "Unable to delete syllabus.");
    }

    setIsDeleting(false);
  };

  // DOWNLOAD SYLLABUS
  const handleDownload = async () => {
    if (!selectedCohortId) return;

    setIsDownloading(true);

    try {
      await DownloadSyllabusFile(selectedCohortId);
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    fetchAllCohorts();
  }, []);

  const detailCards = [
    {
      title: "Weekly Structure",
      value: syllabus?.weeklyStructure,
      icon: CalendarDays,
      color: "blue",
    },
    {
      title: "Capstone Projects",
      value: syllabus?.capstoneProjects,
      icon: Target,
      color: "violet",
    },
    {
      title: "Career & Placement Support",
      value: syllabus?.careerSupport,
      icon: BriefcaseBusiness,
      color: "emerald",
    },
    {
      title: "Delivery Model",
      value: syllabus?.deliveryModel,
      icon: GraduationCap,
      color: "orange",
    },
  ];

  const colorStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
              <BookOpen size={17} />
              Learning Management
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cohort Syllabus
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View, manage and download your cohort course syllabus.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/create-syallabus")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          >
            <Plus size={19} />
            Create Syllabus
          </button>
        </div>

        {/* COHORT SELECTOR */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Layers3 size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Select Cohort
              </h2>
              <p className="text-sm text-slate-500">
                Choose a cohort to view its syllabus.
              </p>
            </div>
          </div>

          <select
            value={selectedCohortId}
            disabled={isLoadingCohorts}
            onChange={(e) => {
              const id = e.target.value;

              setSelectedCohortId(id);
              setSyllabus(null);

              if (id) {
                fetchSyllabus(id);
              }
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">
              {isLoadingCohorts ? "Loading cohorts..." : "Choose a cohort"}
            </option>

            {cohorts.map((cohort) => (
              <option key={cohort.id} value={cohort.id}>
                {cohort.name}
              </option>
            ))}
          </select>
        </div>

        {/* LOADING SYLLABUS */}
        {isLoadingSyllabus && (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading syllabus details...
            </p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoadingSyllabus && !syllabus && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <BookMarked size={30} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              {selectedCohortId
                ? "No Syllabus Available"
                : "Select a Cohort to Get Started"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {selectedCohortId
                ? "There is no syllabus available for this cohort. You can create a new syllabus."
                : "Choose a cohort from the dropdown above to view its course overview, modules, topics and other details."}
            </p>

            {selectedCohortId && (
              <button
                type="button"
                onClick={() => navigate("/create-syallabus")}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <Plus size={17} />
                Create Syllabus
              </button>
            )}
          </div>
        )}

        {/* SYLLABUS CONTENT */}
        {!isLoadingSyllabus && syllabus && (
          <div className="space-y-6">

            {/* COURSE HEADER */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Syllabus Available
                    </span>

                    <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
                      Course Curriculum
                    </h2>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                      {syllabus.courseOverview}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <GraduationCap size={26} />
                  </div>
                </div>
              </div>

              {/* STATISTICS */}
              <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="flex items-center gap-4 p-5 sm:p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CalendarDays size={23} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Course Duration</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {syllabus.durationWeeks} Weeks
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-5 sm:p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Clock3 size={23} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Learning Hours</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {syllabus.learningHours} Hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* AUDIENCE & PREREQUISITES */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Users size={20} />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    Target Audience
                  </h3>
                </div>

                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
                  {syllabus.targetAudience}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <FileText size={20} />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    Prerequisites
                  </h3>
                </div>

                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
                  {syllabus.prerequisites}
                </p>
              </div>
            </div>

            {/* COURSE MODULES */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Detailed Course Syllabus
                  </h3>
                  <p className="text-sm text-slate-500">
                    Explore all modules, topics and subtopics.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {syllabus.modules?.map((module, moduleIndex) => (
                  <div
                    key={moduleIndex}
                    className="overflow-hidden rounded-xl border border-slate-200"
                  >
                    <div className="flex items-start gap-3 bg-slate-50 px-4 py-4 sm:px-5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700">
                        {moduleIndex + 1}
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                          Module {moduleIndex + 1}
                        </p>

                        <h4 className="mt-1 font-bold leading-6 text-slate-900">
                          {module.moduleName}
                        </h4>
                      </div>
                    </div>

                    <div className="space-y-4 p-4 sm:p-5">
                      {module.topics?.map((topic, topicIndex) => (
                        <div
                          key={topicIndex}
                          className="border-l-2 border-indigo-200 pl-4"
                        >
                          <h5 className="text-sm font-semibold text-slate-800">
                            <span className="mr-2 text-indigo-600">
                              {topicIndex + 1}.
                            </span>
                            {topic.title}
                          </h5>

                          {topic.subtopics?.length > 0 && (
                            <ul className="mt-3 space-y-2">
                              {topic.subtopics.map((subtopic, subtopicIndex) => (
                                <li
                                  key={subtopicIndex}
                                  className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                                  <span>{subtopic}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {(!syllabus.modules || syllabus.modules.length === 0) && (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No modules have been added yet.
                  </p>
                )}
              </div>
            </div>

            {/* OTHER COURSE DETAILS */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {detailCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colorStyles[item.color]}`}>
                        <Icon size={20} />
                      </div>

                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
                      {item.value || "Not provided."}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CONTACT INFORMATION */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <Mail size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Contact Information
                  </h3>
                  <p className="text-sm text-slate-500">
                    Get in touch for course-related queries.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <Mail size={19} className="shrink-0 text-indigo-600" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="break-all text-sm font-medium text-slate-800">
                      {syllabus.contactEmail || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <Phone size={19} className="shrink-0 text-indigo-600" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="break-all text-sm font-medium text-slate-800">
                      {syllabus.contactNumber || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <Globe size={19} className="shrink-0 text-indigo-600" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Website</p>
                    <p className="break-all text-sm font-medium text-slate-800">
                      {syllabus.website || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/update-syallabus/${syllabus.cohortId}`)
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-100"
                >
                  <Pencil size={17} />
                  Update Syllabus
                </button>

                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => DeleteSyallabus(syllabus.cohortId)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 size={17} />
                  {isDeleting ? "Deleting..." : "Delete Syllabus"}
                </button>

                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={handleDownload}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={17} />
                  {isDownloading ? "Preparing PDF..." : "Download PDF"}
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default GetSyllabus;
