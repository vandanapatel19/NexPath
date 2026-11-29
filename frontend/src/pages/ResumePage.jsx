import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { apiGetResume } from "@/lib/api";
import ResumeBuilder from "@/components/pages/resume/resume-builder";
import { getButtonClassName } from "@/lib/utils";

export default function ResumePage() {
  const { id } = useParams();
  const {
    loading,
    fn: getResumeFn,
    data: resume,
  } = useFetch(apiGetResume);

  useEffect(() => {
    getResumeFn(id);
  }, [id]);

  return (
    <div className="container mx-auto py-6 px-4">
      {loading ? (
        <BarLoader className="mt-4" width={"100%"} color="gray" />
      ) : id && !resume ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">Resume not found.</p>
          <Link to="/resume-list" className={getButtonClassName({ variant: "outline" })}>
            Back to Resumes
          </Link>
        </div>
      ) : (
        <>
          {id && (
            <Link
              to="/resume-list"
              className={`mb-4 inline-flex ${getButtonClassName({ variant: "link", className: "pl-0" })}`}
            >
              Back to Resumes
            </Link>
          )}
          <ResumeBuilder initialContent={resume?.content} />
        </>
      )}
    </div>
  );
}
