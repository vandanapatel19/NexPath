import React from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { Eye, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { apiDeleteCoverLetter } from "@/lib/api";
import { cn, getButtonClassName } from "@/lib/utils";

export default function CoverLetterList({ coverLetters, onDeleteSuccess }) {
  const navigate = useNavigate();

  const handleDelete = async (letter) => {
    if (
      !window.confirm(
        `This action cannot be undone. This will permanently delete your cover letter for ${letter.jobTitle} at ${letter.companyName}.`
      )
    ) {
      return;
    }

    try {
      const id = letter._id || letter.id;
      await apiDeleteCoverLetter(id);
      toast.success("Cover letter deleted successfully!");
      if (onDeleteSuccess) {
        onDeleteSuccess(id);
      }
    } catch (error) {
      toast.error(error.message || "Failed to delete cover letter");
    }
  };

  if (!coverLetters?.length) {
    return (
      <div className="rounded-xl border bg-card text-card-foreground shadow">
        <div className="flex flex-col space-y-1.5 p-6">
          <div className="font-semibold leading-none tracking-tight">No Cover Letters Yet</div>
          <div className="text-sm text-muted-foreground">
            Create your first cover letter to get started
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {coverLetters.map((letter) => (
        <div key={letter._id || letter.id} className={cn("rounded-xl border bg-card text-card-foreground shadow", "group relative bg-[#0c1222] hover:border-blue-500/20")}>
          <div className="flex flex-col space-y-1.5 p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="leading-none tracking-tight text-xl gradient-title font-bold">
                  {letter.jobTitle} at {letter.companyName}
                </div>
                <div className="text-sm text-muted-foreground">
                  Created {format(new Date(letter.createdAt), "PPP")}
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  className={getButtonClassName({
                    variant: "outline",
                    size: "icon",
                    className: "bg-[#0c182b] border-[#2B4C7E] hover:bg-[#3b7b9b] text-white",
                  })}
                  onClick={() => navigate(`/ai-cover-letter/${letter._id || letter.id}`)}
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete cover letter for ${letter.jobTitle} at ${letter.companyName}`}
                  className={getButtonClassName({
                    variant: "outline",
                    size: "icon",
                    className: "bg-[#0c182b] border-[#83311e] hover:bg-[#bc2e23] text-white",
                  })}
                  onClick={() => handleDelete(letter)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="p-6 pt-0">
            <div className="text-muted-foreground text-sm line-clamp-3">
              {letter.jobDescription}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
