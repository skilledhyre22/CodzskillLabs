
import { useEffect, useState } from "react";
import type { CohortResponse } from "../../types";
import { getPublicCohorts } from "../../services/cohortService";
import { useNavigate, useParams } from "react-router-dom";

const GetPublicCohorts = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const [cohorts, SetCohorts] = useState<CohortResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    const fetchPublicCohorts = async () => {
        if (!courseId) return;

        setIsLoading(true);

        const response = await getPublicCohorts(courseId);

        if (response.isSuccess) {
            SetCohorts(response.data);
        } else {
            SetCohorts([]);
        }

        setIsLoading(false);
    };

    useEffect(() => {
        fetchPublicCohorts();
    }, [courseId]);

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">

            <div className="mx-auto mb-10 max-w-7xl text-center">
                <h1 className="text-3xl font-bold text-gray-900">
                    Explore Our Live Cohorts
                </h1>

                <p className="mt-3 text-gray-500">
                    Learn industry-ready skills through expert-led live training programs.
                </p>
            </div>

            <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">
                    Available Cohorts
                </h2>

                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                    {cohorts.length} Cohorts
                </span>
            </div>

            <div className="mx-auto max-w-7xl">

                {isLoading ? (
                    <div className="py-16 text-center text-gray-500">
                        Loading cohorts...
                    </div>
                ) : cohorts.length > 0 ? (

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {cohorts.map((cohort) => (
                            <div
                                key={cohort.id}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="h-56 w-full overflow-hidden bg-gray-100">
                                    <img
                                        src={cohort.filePath || "/images/dummy.png"}
                                        alt={cohort.name}
                                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                                    />
                                </div>

                                <div className="p-6">
                                    <p className="mb-2 text-sm font-semibold text-blue-600">
                                        {cohort.courseName}
                                    </p>

                                    <h3 className="mb-3 text-xl font-bold text-gray-900">
                                        {cohort.name}
                                    </h3>

                                    <p className="mb-5 line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-500">
                                        {cohort.overview || "No overview available."}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-5">
                                        <div>
                                            <p className="text-xs text-gray-400">Duration</p>
                                            <p className="mt-1 font-semibold text-gray-800">
                                                {cohort.durationWeeks} Weeks
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400">Capacity</p>
                                            <p className="mt-1 font-semibold text-gray-800">
                                                {cohort.capacity} Students
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400">Classes Per Week</p>
                                            <p className="mt-1 font-semibold text-gray-800">
                                                {cohort.classesPerWeek} Classes
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400">Start Date</p>
                                            <p className="mt-1 font-semibold text-gray-800">
                                                {new Date(cohort.startDate).toLocaleDateString("en-IN")}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => navigate(`/cohort-details/${cohort.id}`)}
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                ) : (
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                        <div className="mb-4 text-4xl">📚</div>

                        <h3 className="text-xl font-semibold text-gray-800">
                            No Public Cohorts Available
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            There are currently no published cohorts available for this course.
                            Please check back later.
                        </p>

                        <button
                            onClick={() => navigate("/explore-courses")}
                            className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Explore Other Courses
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GetPublicCohorts;
