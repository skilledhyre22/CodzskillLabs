
import { useEffect, useState } from "react";
import type { CohortCurriculumResponse } from "../../shared/types";
import { deleteCohortCurriculum, getCohortCurriculum } from "../../shared/services/cohortCurriculumService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const GetAllCohortCurriculums = () => {
    const [cohortCurriculums, SetCohortCurriculum] =
        useState<CohortCurriculumResponse[]>([]);
        const navigate=useNavigate();

    const fetchCohortCurriculum = async () => {
        const response = await getCohortCurriculum();

        if (response.isSuccess) {
            SetCohortCurriculum(response.data);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchCohortCurriculum();
    }, []);

    const DeleteCohortCurriculum=async(id:string)=>{
        const response=await deleteCohortCurriculum(id);
        if(response.isSuccess){
            toast.success(response.message)
            await fetchCohortCurriculum();
        }
        else
        {
            toast.error(response.problemDetails?.title)
        }
    }

    return (
        <div className="p-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">

                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Cohort Curriculums
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage weekly curriculum for your cohorts.
                    </p>
                </div>

                {cohortCurriculums.length === 0 ? (
                    <div className="text-center py-16">
                        <h3 className="text-lg font-semibold text-gray-700">
                            No Cohort Curriculums Found
                        </h3>
                        <p className="text-sm text-gray-500 mt-2">
                            Create a curriculum to get started.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-600 text-sm">
                                <tr>
                                    <th className="px-6 py-4">S.No</th>
                                    <th className="px-6 py-4">Week</th>
                                    <th className="px-6 py-4">Title</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {cohortCurriculums && cohortCurriculums.map((curriculum, index) => (
                                    <tr key={curriculum.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-gray-600">
                                            {index + 1}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                                Week {curriculum.weekNumber}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {curriculum.title}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 max-w-sm">
                                            {curriculum.description}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-3">
                                                <button onClick={()=>navigate("/update-cohort-curriculum/"+curriculum.id)} className="text-blue-600 hover:text-blue-800 font-medium">
                                                    Edit
                                                </button>

                                                <button onClick={()=>DeleteCohortCurriculum(curriculum.id)}className="text-red-600 hover:text-red-800 font-medium">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GetAllCohortCurriculums;
