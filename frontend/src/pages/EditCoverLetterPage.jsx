import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BarLoader } from "react-spinners";
import CoverLetterPreview from "@/components/pages/cover-letter/cover-letter-preview";
import useFetch from "@/hooks/use-fetch";
import { apiGetCoverLetter } from "@/lib/api";
import { getButtonClassName } from "@/lib/utils";

export default function EditCoverLetterPage() {
  const { id } = useParams();

  const {
    loading,
    fn: getCoverLetterFn,
    data: coverLetter,
  } = useFetch(() => apiGetCoverLetter(id));

  useEffect(() => {
    if (id) {
      getCoverLetterFn();
    }
  }, [id]);

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex flex-col space-y-2">
        <Link to="/ai-cover-letter">
          <button className={getButtonClassName({ variant: "link", className: "gap-2 pl-0" })}>
            <ArrowLeft className="h-4 w-4" />
            Back to Cover Letters
          </button>
        </Link>

        {loading ? (
          <BarLoader className="mt-4" width={"100%"} color="gray" />
        ) : (
          <>
            <h1 className="text-6xl font-bold gradient-title mb-6">
              {coverLetter?.jobTitle} at {coverLetter?.companyName}
            </h1>
            <CoverLetterPreview content={coverLetter?.content} />
          </>
        )}
      </div>
    </div>
  );
}
