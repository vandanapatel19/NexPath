import React, { useEffect } from "react";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { apiGetAssessments } from "@/lib/api";
import StatsCards from "@/components/pages/interview/stats-cards";
import PerformanceChart from "@/components/pages/interview/performace-chart";
import QuizList from "@/components/pages/interview/quiz-list";

export default function InterviewPrepPage() {
  const {
    loading,
    fn: getAssessmentsFn,
    data: assessments,
  } = useFetch(apiGetAssessments);

  useEffect(() => {
    getAssessmentsFn();
  }, []);

  return (
    <div className="px-5">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">
          Interview Preparation
        </h1>
      </div>

      {loading && (
        <BarLoader className="mt-4" width={"100%"} color="blue" />
      )}

      {!loading && (
        <div className="space-y-6">
          <StatsCards assessments={assessments || []} />
          <PerformanceChart assessments={assessments || []} />
          <QuizList assessments={assessments || []} />
        </div>
      )}
    </div>
  );
}
