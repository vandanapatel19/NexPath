import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CoverLetterGenerator from "@/components/pages/cover-letter/cover-letter-generator";
import { getButtonClassName } from "@/lib/utils";

export default function NewCoverLetterPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex flex-col space-y-2">
        <Link to="/ai-cover-letter">
          <button className={getButtonClassName({ variant: "link", className: "gap-2 pl-0" })}>
            <ArrowLeft className="h-4 w-4" />
            Back to Cover Letters
          </button>
        </Link>

        <div className="pb-6">
          <h1 className="text-6xl font-bold gradient-title">
            Create Cover Letter
          </h1>
          <p className="text-muted-foreground">
            Generate a tailored cover letter for your job application
          </p>
        </div>
      </div>

      <CoverLetterGenerator />
    </div>
  );
}
