import { format, isValid } from "date-fns";
import { Eye, FileText, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { apiDeleteResume } from "@/lib/api";
import { cn, getButtonClassName } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

export default function ResumeList({ resumes = [], onDeleteSuccess }) {
  const navigate = useNavigate();
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "This action cannot be undone. This will permanently delete this saved resume."
      )
    ) {
      return;
    }

    try {
      await apiDeleteResume(id);
      toast.success("Resume deleted successfully!");
      onDeleteSuccess?.(id);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to delete resume");
    }
  };

  if (resumes.length === 0) {
    return (
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "bg-[#0a0818]")}>
        <div className="flex flex-col space-y-1.5 p-6">
          <div className="font-semibold leading-none tracking-tight">No Resumes Yet</div>
          <div className="text-sm text-muted-foreground">
            Create and save a resume to see it here.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {resumes.map((resume) => {
        const savedAt = resume.updatedAt || resume.createdAt;
        const savedDate = savedAt ? new Date(savedAt) : null;

        return (
          <div key={resume._id} className={cn("rounded-xl border bg-card text-card-foreground shadow", "min-w-0 bg-[#0c1222] hover:border-blue-500/20")}>
            <div className="flex flex-col space-y-1.5 p-6">
              <div className="font-semibold leading-none tracking-tight flex items-center gap-2">
                <FileText className="h-5 w-5 shrink-0 text-primary" />
                {resume.userName || 'Resume'}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`View ${resume.userName || "resume"}`}
                    className={getButtonClassName({ variant: "outline", size: "icon", className: "border-[#1e5683] text-white hover:bg-blue-600" })}
                    onClick={() => navigate(`/resume/${resume._id || resume.id}`)}
                  >
                    <Eye className="h-4 w-4 shrink-0 text-primary" />
                  </button>
                  
                  <button
                    type="button"
                    aria-label="Delete resume"
                    className={getButtonClassName({ variant: "outline", size: "icon", className: "border-[#83311e] text-white hover:bg-[#ae2920]" })}
                    onClick={() => handleDelete(resume._id)}
                  >
                    <Trash2 className="h-4 w-4 shrink-0 text-primary" />
                  </button>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                {savedDate && isValid(savedDate)
                  ? `Saved ${format(savedDate, "PPP 'at' p")}`
                  : "Saved resume"}
              </div>
            </div>
            <div className="p-6 pt-0 space-y-3">
              <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground line-clamp-6">
                {resume.content || "This resume has no content."}
              </p>
              {typeof resume.atsScore === "number" && (
                <p className="text-sm font-medium">ATS score: {resume.atsScore}</p>
              )}
              {resume.feedback && (
                <p className="text-sm text-muted-foreground">{resume.feedback}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
