import { useEffect, useState } from "react";
import type { CourseResponse } from "../../types";
import { getPublishedCourses } from "../../services/courseService";
import dummy from "../../../assets/dummy.png"

const GetCourses = () => {
  const [courses, setCourses] = useState<CourseResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    const response = await getPublishedCourses();
    console.log(response)

    if (response.isSuccess) {
      setCourses(response.data ?? []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  if (loading) {
    return <p className="py-10 text-center text-slate-500">Loading courses...</p>;
  }

  
  

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
      {courses && courses.map((course) => (
        <div
          key={course.id}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Course Image */}
          <div className="relative h-52 overflow-hidden bg-slate-100">
            <img
              src={course.images?.[0]?.filePath || dummy}
              alt={course.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 shadow">
              {course.category}
            </span>

           
          </div>

          {/* Course Details */}
          <div className="p-5">
            <h3 className="line-clamp-1 text-xl font-bold text-slate-800">
              {course.title}
            </h3>

            <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
              {course.description}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-400">Course Price</p>
                <p className="mt-1 text-xl font-extrabold text-indigo-600">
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
  );
};

export default GetCourses;
