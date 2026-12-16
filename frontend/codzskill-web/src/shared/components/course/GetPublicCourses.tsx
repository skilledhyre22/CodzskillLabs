
import { useEffect, useState } from "react";
import type { CourseResponse } from "../../types";
import { getPublicCourses } from "../../services/courseService";

import dummy from "../../../assets/dummy.png";
import { useNavigate } from "react-router-dom";
import { getEnumKeyValue } from "../../utilis/enumToArray";
import { CourseCategory } from "../../enums/Enums";

const GetPublicCourses = () => {
  const [courses, setCourses] = useState<CourseResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const categories = getEnumKeyValue(CourseCategory);

  const fetchCourses = async () => {
    const response = await getPublicCourses();

    if (response.isSuccess) {
      setCourses(response.data ?? []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === null ||
      Number(course.category) === selectedCategory;

    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description?.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <p className="py-10 text-center">Loading courses...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading and Search */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Explore Courses
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Learn in-demand skills with industry experts.
            </p>
          </div>

          <div className="w-full md:max-w-sm">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses (e.g. .NET, React, AI)"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-3">

          <button
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
              selectedCategory === null
                ? "border-indigo-600 bg-indigo-600 text-white shadow"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-400"
            }`}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(Number(category.key))}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
                selectedCategory === Number(category.key)
                  ? "border-indigo-600 bg-indigo-600 text-white shadow"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-400"
              }`}
            >
              {Number(category.key) === CourseCategory.AI
                ? "AI & Data"
                : String(category.value)}
            </button>
          ))}

        </div>

        {/* Course Count */}
        <p className="mb-5 text-sm text-slate-500">
          Showing {filteredCourses.length} courses
        </p>

        {/* Courses */}
        {filteredCourses.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold text-slate-700">
              No Courses Found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Try another category or search keyword.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Course Banner */}
                <div className="relative aspect-[16/7] overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-700">

                  <img
                    src={course.images?.[0]?.filePath || dummy}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/30 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-lg border border-white/30 bg-white/15 px-4 py-3 text-lg font-bold text-white backdrop-blur-sm">
                    {String(
                      categories.find(
                        (item) => Number(item.key) === Number(course.category)
                      )?.value ?? course.category
                    )}
                  </span>

                  {course.badgeLabel && (
                    <span className="absolute right-4 top-5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-indigo-700 shadow">
                      {course.badgeLabel}
                    </span>
                  )}

                </div>

                {/* Course Details */}
                <div className="p-6">

                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                    {course.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
                    {course.description || "Explore this course and develop industry-ready skills."}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

                    <div>
                      <p className="text-xs text-slate-400">
                        Course Price
                      </p>

                      <p className="mt-1 text-xl font-extrabold text-slate-900">
                        ₹{course.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        navigate(`/public-cohorts/${course.id}`)
                      }
                      className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                    >
                      View Cohorts →
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default GetPublicCourses;
