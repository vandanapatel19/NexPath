import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { BarLoader } from "react-spinners";
import CoverLetterList from "@/components/pages/cover-letter/cover-letter-list";
import useFetch from "@/hooks/use-fetch";
import { apiGetCoverLetters } from "@/lib/api";
import { getButtonClassName } from "@/lib/utils";

export default function CoverLetterPage() {
  const {
    loading,
    fn: getCoverLettersFn,
    data: coverLetters,
    setData: setCoverLetters,
  } = useFetch(apiGetCoverLetters);

  useEffect(() => {
    getCoverLettersFn();
  }, []);

  const handleDeleteSuccess = (deletedId) => {
    setCoverLetters((prev) => prev.filter((item) => (item._id || item.id) !== deletedId));
  };

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex flex-col md:flex-row gap-2 items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">My Cover Letters</h1>
        <Link to="/ai-cover-letter/new">
          <button className="h-10 w-30 bg-blue-900 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded flex items-center justify-center">
            <Plus className="h-4 w-4 mr-2" />
            Create New
          </button>
        </Link>
      </div>

      {loading ? (
        <BarLoader className="mt-4" width={"100%"} color="blue" />
      ) : (
        <CoverLetterList
          coverLetters={coverLetters || []}
          onDeleteSuccess={handleDeleteSuccess}
        />
      )}
    </div>
  );
}
