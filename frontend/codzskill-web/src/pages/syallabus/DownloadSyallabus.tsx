import { toast } from "react-toastify";
import { downloadSyllabus } from "../../shared/services/syallabusService";

export const DownloadSyllabusFile = async (cohortId: string) => {
  const toastId = toast.loading("Preparing your syllabus...");

  try {
    const pdf = await downloadSyllabus(cohortId);

    const url = window.URL.createObjectURL(pdf);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CodzSkill-Curriculum.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);

    toast.update(toastId, {
      render: "Syllabus downloaded successfully.",
      type: "success",
      isLoading: false,
      autoClose: 3000,
    });
  } catch {
    toast.update(toastId, {
      render: "Failed to download syllabus.",
      type: "error",
      isLoading: false,
      autoClose: 3000,
    });
  }
};