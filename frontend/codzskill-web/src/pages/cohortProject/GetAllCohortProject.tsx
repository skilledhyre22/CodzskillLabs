
import { useEffect, useState } from "react";
import type { CohortProjectResponse } from "../../shared/types";
import { deleteCohortProject, getAllCohortProject } from "../../shared/services/cohortProjectService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const GetAllCohortProjects = () => {
    const [projects, setProjects] = useState<CohortProjectResponse[]>([]);
   const navigate=useNavigate();
    const fetchProjects = async () => {
        const response = await getAllCohortProject();

        if (response.isSuccess) {
            setProjects(response.data);
        } else {
            toast.error(response.problemDetails?.title);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const DeleteCohortProject=async(id:string)=>{
        const response=await deleteCohortProject(id as string);
        if(response.isSuccess){
            toast.success(response.message)
            await fetchProjects();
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
                        Cohort Projects
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage practical projects for your cohorts.
                    </p>
                </div>

                {projects.length === 0 ? (
                    <div className="text-center py-16">
                        <h3 className="text-lg font-semibold text-gray-700">
                            No Cohort Projects Found
                        </h3>
                        <p className="text-sm text-gray-500 mt-2">
                            Create a project to get started.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-600 text-sm">
                                <tr>
                                    <th className="px-6 py-4">S.No</th>
                                    <th className="px-6 py-4">Project Title</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4">Technologies</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {projects.map((project, index) => (
                                    <tr key={project.id} className="hover:bg-gray-50">

                                        <td className="px-6 py-4 text-gray-600">
                                            {index + 1}
                                        </td>

                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {project.title}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 max-w-sm">
                                            {project.description}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {project.technologies}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-3">
                                                <button
  onClick={() => {
    
    navigate(`/update-cohort-project/${project.id}`);
  }}
  className="text-blue-600 hover:text-blue-800 font-medium"
>
  Edit
</button>

                                                <button onClick={()=>DeleteCohortProject(project.id)}
                                                className="text-red-600 hover:text-red-800 font-medium">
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

export default GetAllCohortProjects;
