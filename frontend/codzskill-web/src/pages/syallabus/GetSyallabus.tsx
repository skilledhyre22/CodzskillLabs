
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type {
  CohortResponse,
  SyllabusResponse,
} from "../../shared/types";
import { getAllCohorts } from "../../shared/services/cohortService";
import {
  deleteSyllabus,
  downloadSyllabus,
  getSyllabus,
} from "../../shared/services/syallabusService";
import { useNavigate } from "react-router-dom";
import { DownloadSyllabusFile } from "./DownloadSyallabus";

const GetSyllabus = () => {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const [selectedCohortId, setSelectedCohortId] = useState("");
  const [syllabus, setSyllabus] = useState<SyllabusResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

const handleDownload = async () => {
  if (!syllabus) return;

  setIsDownloading(true);

  const response = await downloadSyllabus(syllabus.cohortId);

  if (response.isSuccess) {
    const blob = response.data;
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Syllabus.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);

    toast.success("Syllabus downloaded successfully.");
  } else {
    toast.error(response.problemDetails?.title || "Download failed.");
  }

  setIsDownloading(false);
};

  const navigate = useNavigate();

  const fetchAllCohorts = async () => {
    const response = await getAllCohorts();

    if (response.isSuccess) {
      setCohorts(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

  const fetchSyllabus = async (cohortId: string) => {
    const response = await getSyllabus(cohortId);

    if (response.isSuccess) {
      setSyllabus(response.data);
    } else {
      setSyllabus(null);
      toast.error(response.problemDetails?.title);
    }
  };

  const DeleteSyallabus = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this syllabus?")) {
      return;
    }

    setIsDeleting(true);

    const response = await deleteSyllabus(id);

    if (response.isSuccess) {
      toast.success(response.message);
      setSyllabus(null);
      setSelectedCohortId("");
    } else {
      toast.error(response.problemDetails?.title);
    }

    setIsDeleting(false);
  };

  useEffect(() => {
    fetchAllCohorts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
     <button
  onClick={() => navigate("/create-syallabus")}
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg active:translate-y-0"
>
  <span className="text-lg">+</span>
  Create Syllabus
</button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Get Cohort Syllabus
        </h2>

        {/* Select Cohort */}
        <div className="mb-6">
          <label className="block font-medium mb-2">
            Select Cohort
          </label>

          <select
            value={selectedCohortId}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedCohortId(id);
              setSyllabus(null);

              if (id) {
                fetchSyllabus(id);
              }
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="">Select Cohort</option>

            {cohorts.map((cohort) => (
              <option key={cohort.id} value={cohort.id}>
                {cohort.name}
              </option>
            ))}
          </select>
        </div>

        {/* Syllabus Details */}
        {syllabus && (
          <div className="space-y-6">

            <div>
              <h3 className="text-lg font-bold mb-2">Course Overview</h3>
              <p className="text-gray-600 whitespace-pre-line">
                {syllabus.courseOverview}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Duration</p>
                <p className="font-semibold">
                  {syllabus.durationWeeks} Weeks
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Learning Hours</p>
                <p className="font-semibold">
                  {syllabus.learningHours} Hours
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-2">Target Audience</h3>
              <p className="text-gray-600 whitespace-pre-line">
                {syllabus.targetAudience}
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">Prerequisites</h3>
              <p className="text-gray-600 whitespace-pre-line">
                {syllabus.prerequisites}
              </p>
            </div>

            {/* Modules */}
            <div>
              <h3 className="text-xl font-bold mb-4">Course Modules</h3>

              <div className="space-y-4">
                {syllabus.modules?.map((module, moduleIndex) => (
                  <div
                    key={moduleIndex}
                    className="border border-gray-200 rounded-lg p-5"
                  >
                    <h4 className="font-bold text-lg mb-3">
                      Module {moduleIndex + 1}: {module.moduleName}
                    </h4>

                    <div className="space-y-4">
                      {module.topics?.map((topic, topicIndex) => (
                        <div
                          key={topicIndex}
                          className="bg-gray-50 p-4 rounded-lg"
                        >
                          <h5 className="font-semibold">
                            {topicIndex + 1}. {topic.title}
                          </h5>

                          <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-600">
                            {topic.subtopics?.map((subtopic, subtopicIndex) => (
                              <li key={subtopicIndex}>{subtopic}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Details */}
            {([
              ["weeklyStructure", "Weekly Structure"],
              ["capstoneProjects", "Capstone Projects"],
              ["careerSupport", "Career Support"],
              ["deliveryModel", "Delivery Model"],
              ["contactEmail", "Contact Email"],
              ["contactNumber", "Contact Number"],
              ["website", "Website"],
            ] as const).map(([key, label]) => (
              <div key={key}>
                <h3 className="font-bold mb-2">{label}</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {syllabus[key]}
                </p>
              </div>
            ))}

            {/* Update and Delete Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() =>
                  navigate(`/update-syallabus/${syllabus.cohortId}`)
                }
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
              >
                Update Syllabus
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={() => DeleteSyallabus(syllabus.cohortId)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold disabled:bg-gray-400"
              >
                {isDeleting ? "Deleting..." : "Delete Syllabus"}
              </button>
        <button   className="flex-1 bg-gray-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold disabled:bg-gray-400"
  onClick={() => DownloadSyllabusFile(selectedCohortId)}
  disabled={!selectedCohortId}
>
  Download Syllabus
</button>
            </div>

          </div>
        )}

        {!syllabus && selectedCohortId && (
          <p className="text-gray-500">
            No syllabus found for this cohort.
          </p>
        )}

      </div>
    </div>
  );
};

export default GetSyllabus;
