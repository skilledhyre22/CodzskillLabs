
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type {
  CohortResponse,
  CohortCurriculumResponse,
  CohortProjectResponse,
  CohortScheduleResponse,
  CohortFaqResponse,
  CohortTrainerResponse,
} from "../../types";

import {
  getPublicCohorts,
  getCohortTrainer,
} from "../../services/cohortService";

import { getCohortCurriculum } from "../../services/cohortCurriculumService";
import { getAllCohortProject } from "../../services/cohortProjectService";
import { getAllCohortSchdedule } from "../../services/cohortScheduleService";
import { getAllCohortFaq } from "../../services/cohortFaqService";

import { DownloadSyllabusFile } from "../../../pages/syallabus/DownloadSyallabus";
import dummy from "../../../assets/dummy.png";
import { createEnrollment } from "../../services/cohortEnrollmentService";

type TabType =
  | "Overview"
  | "Curriculum"
  | "Projects"
  | "Schedule"
  | "Trainer"
  | "FAQs";

const tabs: TabType[] = [
  "Overview",
  "Curriculum",
  "Projects",
  "Schedule",
  "Trainer",
  "FAQs",
];

const GetPublicCohorts = () => {
  const { id } = useParams<{ id: string }>();

  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [selectedCohort, setSelectedCohort] =
    useState<CohortResponse | null>(null);

  const [curriculum, setCurriculum] =
    useState<CohortCurriculumResponse[]>([]);
  const [projects, setProjects] =
    useState<CohortProjectResponse[]>([]);
  const [schedules, setSchedules] =
    useState<CohortScheduleResponse[]>([]);
  const [faqs, setFaqs] =
    useState<CohortFaqResponse[]>([]);
  const [trainer, setTrainer] =
    useState<CohortTrainerResponse | null>(null);

  const [activeTab, setActiveTab] = useState<TabType>("Overview");

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Open selected cohort details
  const openDetails = useCallback(
    async (cohort: CohortResponse) => {
      setSelectedCohort(cohort);
      setActiveTab("Overview");
      setDetailsLoading(true);

      setCurriculum([]);
      setProjects([]);
      setSchedules([]);
      setFaqs([]);
      setTrainer(null);

      const results = await Promise.allSettled([
        getCohortCurriculum(),
        getAllCohortProject(),
        getAllCohortSchdedule(),
        getAllCohortFaq(),
        getCohortTrainer(cohort.id),
      ]);

      const [
        curriculumResult,
        projectResult,
        scheduleResult,
        faqResult,
        trainerResult,
      ] = results;

      if (
        curriculumResult.status === "fulfilled" &&
        curriculumResult.value.isSuccess
      ) {
        setCurriculum(curriculumResult.value.data ?? []);
      }

      if (
        projectResult.status === "fulfilled" &&
        projectResult.value.isSuccess
      ) {
        setProjects(projectResult.value.data ?? []);
      }

      if (
        scheduleResult.status === "fulfilled" &&
        scheduleResult.value.isSuccess
      ) {
        setSchedules(scheduleResult.value.data ?? []);
      }

      if (
        faqResult.status === "fulfilled" &&
        faqResult.value.isSuccess
      ) {
        setFaqs(faqResult.value.data ?? []);
      }

      if (
        trainerResult.status === "fulfilled" &&
        trainerResult.value.isSuccess
      ) {
        setTrainer(trainerResult.value.data ?? null);
      }

      setDetailsLoading(false);
    },
    []
  );

  // Fetch public cohorts
  useEffect(() => {
    const fetchCohorts = async () => {
      if (!id) {
        setCohorts([]);
        setSelectedCohort(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setSelectedCohort(null);
      setCohorts([]);

      try {
        const response = await getPublicCohorts(id);

        if (!response.isSuccess) {
          setCohorts([]);
          return;
        }

        const cohortList = response.data ?? [];

        setCohorts(cohortList);

        // No cohort: empty state will be displayed
        if (cohortList.length === 0) {
          setSelectedCohort(null);
          return;
        }

        // Only one cohort: open details directly
        if (cohortList.length === 1) {
          setLoading(false);
          await openDetails(cohortList[0]);
        }
      } catch (error) {
        console.error("Failed to fetch cohorts:", error);
        setCohorts([]);
        setSelectedCohort(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCohorts();
  }, [id, openDetails]);

  // Back to cohort listing
  const handleBack = () => {
    setSelectedCohort(null);
    setActiveTab("Overview");
  };

  // Main loader
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  // No cohorts available
  if (!selectedCohort && cohorts.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <span className="text-3xl">📚</span>
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-800">
            No Cohorts Available
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            No cohorts are currently available for this course.
            Please check back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">
      {!selectedCohort ? (
        <>
          {/* Cohort Listing Header */}

          <div className="mb-10 text-center">
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              CODZSKILL LABS
            </span>

            <h1 className="mt-5 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Explore Our Live Cohorts
            </h1>

            <p className="mt-3 text-slate-500">
              Choose your preferred cohort and start your learning journey.
            </p>
          </div>

          {/* Multiple Cohort Cards */}

          <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {cohorts.map((cohort) => (
              <div
                key={cohort.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={cohort.filePath || dummy}
                    alt={cohort.name}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                    LIVE COHORT
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-sm font-semibold text-indigo-600">
                    {cohort.courseName}
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {cohort.name}
                  </h2>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                    {cohort.overview || "Overview is not available yet."}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-y border-slate-100 py-4 text-sm">
                    <div>
                      <p className="text-slate-400">Duration</p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {cohort.durationWeeks} Weeks
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">Capacity</p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {cohort.capacity} Students
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">Classes</p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {cohort.classesPerWeek} / Week
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">Start Date</p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {new Date(cohort.startDate).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => openDetails(cohort)}
                    className="mt-5 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
                  >
                    View Cohort →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Back Button - Only for Multiple Cohorts */}

          {cohorts.length > 1 && (
            <button
              onClick={handleBack}
              className="mb-6 flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              ← Back to Cohorts
            </button>
          )}

          {/* Hero Section */}

          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-slate-950 to-slate-900 opacity-95" />

            <div className="relative grid items-center gap-8 p-7 md:grid-cols-2 md:p-12">
              <div>
                <span className="rounded-full bg-indigo-500/20 px-4 py-2 text-xs font-bold tracking-wider text-indigo-300">
                  CODZSKILL LIVE TRAINING
                </span>

                <h1 className="mt-6 text-3xl font-extrabold leading-tight md:text-5xl">
                  {selectedCohort.courseName}
                </h1>

                <h2 className="mt-3 text-xl font-semibold text-indigo-300 md:text-2xl">
                  {selectedCohort.name}
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-slate-300">
                  {selectedCohort.overview ||
                    "Explore the complete cohort details, curriculum and learning experience."}
                </p>
                <button
                  onClick={() => createEnrollment({cohortId:selectedCohort.id})}
                  className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-700"
                >
                  Enroll Now
                </button>
                <button
                  onClick={() => DownloadSyllabusFile(selectedCohort.id)}
                  className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-700"
                >
                  Download Syllabus PDF ↓
                </button>
              </div>

              <div>
                <img
                  src={selectedCohort.filePath || dummy}
                  alt={selectedCohort.name}
                  className="h-64 w-full rounded-2xl object-cover shadow-2xl md:h-80"
                />
              </div>
            </div>
          </div>

          {/* Cohort Stats */}

          <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                label: "Duration",
                value: `${selectedCohort.durationWeeks} Weeks`,
                icon: "📅",
              },
              {
                label: "Classes Per Week",
                value: selectedCohort.classesPerWeek,
                icon: "🎓",
              },
              {
                label: "Student Capacity",
                value: selectedCohort.capacity,
                icon: "👥",
              },
              {
                label: "Start Date",
                value: new Date(selectedCohort.startDate).toLocaleDateString("en-IN"),
                icon: "🚀",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="text-2xl">{item.icon}</span>
                <p className="mt-3 text-sm text-slate-500">{item.label}</p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Tabs */}

          <div className="mx-auto mt-10 max-w-7xl">
            <div className="flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap rounded-lg px-5 py-3 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}

            <div className="mt-6 min-h-[300px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              {detailsLoading ? (
                <div className="flex min-h-[250px] items-center justify-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
                </div>
              ) : (
                <>
                  {/* Overview */}

                  {activeTab === "Overview" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Cohort Overview
                      </h2>

                      {selectedCohort.overview ? (
                        <p className="mt-5 whitespace-pre-line leading-8 text-slate-600">
                          {selectedCohort.overview}
                        </p>
                      ) : (
                        <p className="mt-5 text-slate-500">
                          Overview is not available for this cohort yet.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Curriculum */}

                  {activeTab === "Curriculum" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Course Curriculum
                      </h2>

                      {curriculum.length === 0 ? (
                        <p className="mt-6 text-slate-500">
                          Curriculum is not available for this cohort yet.
                        </p>
                      ) : (
                        <div className="mt-6 space-y-4">
                          {curriculum.map((item) => (
                            <div
                              key={item.id}
                              className="rounded-xl border border-slate-200 p-5"
                            >
                              <p className="text-sm font-semibold text-indigo-600">
                                Week {item.weekNumber}
                              </p>

                              <h3 className="mt-2 text-lg font-bold text-slate-900">
                                {item.title}
                              </h3>

                              <p className="mt-2 leading-7 text-slate-600">
                                {item.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Projects */}

                  {activeTab === "Projects" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Projects & Practical Learning
                      </h2>

                      {projects.length === 0 ? (
                        <p className="mt-6 text-slate-500">
                          No projects are available for this cohort yet.
                        </p>
                      ) : (
                        <div className="mt-6 grid gap-5 md:grid-cols-2">
                          {projects.map((project) => (
                            <div
                              key={project.id}
                              className="rounded-xl border border-slate-200 p-5 transition hover:shadow-md"
                            >
                              <h3 className="text-lg font-bold text-slate-900">
                                {project.title}
                              </h3>

                              <p className="mt-3 leading-7 text-slate-600">
                                {project.description}
                              </p>

                              {project.technologies && (
                                <p className="mt-4 text-sm font-semibold text-indigo-600">
                                  Technologies: {project.technologies}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Schedule */}

                  {activeTab === "Schedule" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Class Schedule
                      </h2>

                      {schedules.length === 0 ? (
                        <p className="mt-6 text-slate-500">
                          Schedule is not available for this cohort yet.
                        </p>
                      ) : (
                        <div className="mt-6 space-y-4">
                          {schedules.map((schedule) => (
                            <div
                              key={schedule.id}
                              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-5 sm:flex-row sm:items-center"
                            >
                              <div>
                                <p className="font-bold text-indigo-600">
                                  {schedule.day}
                                </p>

                                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                                  {schedule.title}
                                </h3>
                              </div>

                              <div className="rounded-lg bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700">
                                {schedule.startTime} - {schedule.endTime}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Trainer */}

                  {activeTab === "Trainer" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Your Trainer
                      </h2>

                      {!trainer?.trainerName ? (
                        <p className="mt-6 text-slate-500">
                          Trainer details are not available for this cohort yet.
                        </p>
                      ) : (
                        <div className="mt-6 flex flex-col gap-6 rounded-2xl border border-slate-200 p-6 sm:flex-row sm:items-center">
                          <img
                            src={trainer.filePath || dummy}
                            alt={trainer.trainerName}
                            className="h-32 w-32 rounded-2xl object-cover"
                          />

                          <div>
                            <h3 className="text-xl font-bold text-slate-900">
                              {trainer.trainerName}
                            </h3>

                            <p className="mt-1 text-indigo-600">
                              {trainer.designation || "Trainer"}
                            </p>

                            {trainer.primarySkill && (
                              <p className="mt-3 text-sm text-slate-600">
                                Primary Skill: {trainer.primarySkill}
                              </p>
                            )}

                            {trainer.yearsOfExperience != null && (
                              <p className="mt-2 text-sm text-slate-600">
                                Experience: {trainer.yearsOfExperience} Years
                              </p>
                            )}

                            {trainer.trainerEmail && (
                              <p className="mt-2 text-sm text-slate-600">
                                Email: {trainer.trainerEmail}
                              </p>
                            )}

                            {trainer.bio && (
                              <p className="mt-4 leading-7 text-slate-600">
                                {trainer.bio}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* FAQs */}

                  {activeTab === "FAQs" && (
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        Frequently Asked Questions
                      </h2>

                      {faqs.length === 0 ? (
                        <p className="mt-6 text-slate-500">
                          FAQs are not available for this cohort yet.
                        </p>
                      ) : (
                        <div className="mt-6 space-y-4">
                          {faqs.map((faq) => (
                            <div
                              key={faq.id}
                              className="rounded-xl border border-slate-200 p-5"
                            >
                              <h3 className="font-bold text-slate-900">
                                {faq.question}
                              </h3>

                              <p className="mt-3 leading-7 text-slate-600">
                                {faq.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default GetPublicCohorts;