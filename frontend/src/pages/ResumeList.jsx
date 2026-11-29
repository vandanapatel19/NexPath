import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { BarLoader } from "react-spinners";
import ResumeList from "@/components/pages/resume/resume-list.jsx";
import useFetch from "@/hooks/use-fetch";
import { apiGetResumes } from "@/lib/api";
import { getButtonClassName } from "@/lib/utils";

export default function ResumeListPage() {
  const {
    loading,
    fn: getResumes,
    data: resumes,
    setData: setResumes,
  } = useFetch(apiGetResumes);

  useEffect(() => {
    getResumes();
  }, []);

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex flex-col md:flex-row gap-2 items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">My Resumes</h1>
        <Link to="/resume">
          <button className="h-10 w-30 bg-blue-900 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded">
            Create Resume
          </button>
        </Link>
      </div>

      {loading ? (
        <BarLoader className="mt-4" width={"100%"} color="blue" />
      ) : (
        <ResumeList
          resumes={resumes || []}
          onDeleteSuccess={(id) =>
            setResumes((currentResumes = []) =>
              currentResumes.filter((resume) => String(resume._id) !== String(id))
            )
          }
        />
      )}
    </div>
  );
}
