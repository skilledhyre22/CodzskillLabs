
import { useEffect, useState } from "react";
import type { CourseResponse } from "../../types";
import { getPublicCourses } from "../../services/courseService";
import dummy from "../../../assets/dummy.png";

const GetCourses = () => {
  const [courses, setCourses] = useState<CourseResponse[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <p className="py-10 text-center">Loading courses...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Explore Our Courses
          </h1>
          <p className="mt-2 text-slate-500">
            Learn new skills and build your career with us.
          </p>
        </div>

        {courses.length === 0 ? (
          <h2 className="py-16 text-center text-slate-500">
            No Courses Available Now. Stay Connected For Updates...
          </h2>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={course.images?.[0]?.filePath || dummy}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-indigo-700 shadow">
                    {course.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">
                    {course.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                    {course.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <div>
                      <p className="text-xs text-slate-400">Course Price</p>
                      <p className="mt-1 text-2xl font-extrabold text-indigo-600">
                        ₹{course.price}
                      </p>
                    </div>

                    {course.badgeLabel && (
                      <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700">
                        {course.badgeLabel}
                      </span>
                    )}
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

export default GetCourses;
