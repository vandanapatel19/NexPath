import React from "react";
import { Brain, Target, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatsCards({ assessments }) {
  const getAverageScore = () => {
    if (!assessments?.length) return 0;
    const total = assessments.reduce(
      (sum, assessment) => sum + assessment.quizScore,
      0
    );
    return (total / assessments.length).toFixed(1);
  };

  const getLatestAssessment = () => {
    if (!assessments?.length) return null;
    return assessments[assessments.length - 1];
  };

  const getTotalQuestions = () => {
    if (!assessments?.length) return 0;
    return assessments.reduce(
      (sum, assessment) => sum + (assessment.questions?.length || 0),
      0
    );
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border text-card-foreground shadow bg-[#0c1222]">
        <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="leading-none tracking-tight text-sm font-medium">Average Score</div>
          <Trophy className="h-4 w-4 text-yellow-500" />
        </div>
        <div className="p-6 pt-0">
          <div className="text-2xl font-bold text-blue-500">{getAverageScore()}%</div>
          <p className="text-xs text-muted-foreground">
            Across all assessments
          </p>
        </div>
      </div>

      <div className="rounded-xl border text-card-foreground shadow bg-[#0c1222]">
        <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="leading-none tracking-tight text-sm font-medium">
            Questions Practiced
          </div>
          <Brain className="h-4 w-4 text-green-500" />
        </div>
        <div className="p-6 pt-0">
          <div className="text-2xl font-bold text-blue-500">{getTotalQuestions()}</div>
          <p className="text-xs text-muted-foreground">Total questions</p>
        </div>
      </div>

      <div className="rounded-xl border text-card-foreground shadow bg-[#0c1222]">
        <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="leading-none tracking-tight text-sm font-medium">Latest Score</div>
          <Target className="h-4 w-4 text-red-500" />
        </div>
        <div className="p-6 pt-0">
          <div className="text-2xl font-bold text-blue-500">
            {getLatestAssessment() ? getLatestAssessment().quizScore.toFixed(1) : 0}%
          </div>
          <p className="text-xs text-muted-foreground">Most recent quiz</p>
        </div>
      </div>
    </div>
  );
}
