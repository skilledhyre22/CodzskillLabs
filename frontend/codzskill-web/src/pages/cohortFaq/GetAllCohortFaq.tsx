
import { useEffect, useState } from "react";
import type { CohortFaqResponse } from "../../shared/types";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { deleteCohortFaq, getAllCohortFaq } from "../../shared/services/cohortFaqService";

const GetAllCohortFaqs = () => {
  const [faqs, setFaqs] = useState<CohortFaqResponse[]>([]);
  const navigate = useNavigate();

  const fetchFaqs = async () => {
    const response = await getAllCohortFaq();

    if (response.isSuccess) {
      setFaqs(response.data);
    } else {
      toast.error(response.problemDetails?.title);
    }
  };

 const DeleteCohortFaq=async(id:string)=>{
  const response = await deleteCohortFaq(id as string);
  if(response.isSuccess){
    toast.success(response.message)
    await fetchFaqs();
  }
  else{
    toast.error(response.problemDetails?.title)
  }
 }

  useEffect(() => {
    fetchFaqs();
  }, []);

  
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Cohort FAQs
        </h2>

        <button
          onClick={() => navigate("/create-cohort-faq")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
        >
          Add FAQ
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {faqs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No FAQs found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">S.No</th>
                  <th className="px-6 py-4">Question</th>
                  <th className="px-6 py-4">Answer</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {faqs.map((faq, index) => (
                  <tr key={faq.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{index + 1}</td>

                    <td className="px-6 py-4 font-medium text-gray-800">
                      {faq.question}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {faq.answer}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          navigate(`/update-cohort-faq/${faq.id}`)
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          DeleteCohortFaq(faq.id)
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Delete
                      </button>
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

export default GetAllCohortFaqs;
