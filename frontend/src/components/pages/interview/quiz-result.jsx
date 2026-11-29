import React from "react";
import { Trophy, CheckCircle2, XCircle } from "lucide-react";
import { getButtonClassName } from "@/lib/utils";

export default function QuizResult({
  result,
  hideStartNew = false,
  onStartNew,
}) {
  if (!result) return null;

  return (
    <div className="mx-auto">
      <h1 className="flex items-center gap-2 text-3xl gradient-title mb-4">
        <Trophy className="h-6 w-6 text-yellow-500" />
        Quiz Results
      </h1>

      <div className="p-6 pt-0 space-y-6">
        {/* Score Overview */}
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold">{Number(result.quizScore).toFixed(1)}%</h3>
          <div
            role="progressbar"
            aria-label="Quiz score"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Number(result.quizScore)}
            className="relative h-2 w-full overflow-hidden rounded-full bg-primary/20"
          >
            <div
              className="h-full w-full flex-1 bg-blue-500/80 transition-all"
              style={{
                transform: `translateX(-${100 - (Number(result.quizScore) || 0)}%)`,
              }}
            />
          </div>
        </div>

        {/* Improvement Tip */}
        {result.improvementTip && (
          <div className="bg-[#0d152d] p-4 rounded-lg">
            <p className="font-medium">Improvement Tip:</p>
            <p className="text-muted-foreground">{result.improvementTip}</p>
          </div>
        )}

        {/* Questions Review */}
        <div className="space-y-4">
          <h3 className="font-medium">Question Review</h3>
          {(result.questions || []).map((q, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">{q.question}</p>
                {q.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Your answer: {q.userAnswer || "None"}</p>
                {!q.isCorrect && <p>Correct answer: {q.answer}</p>}
              </div>
              {q.explanation && (
                <div className="text-sm bg-muted p-2 rounded bg-[#0d152d]">
                  <p className="font-medium">Explanation:</p>
                  <p>{q.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {!hideStartNew && (
        <div className="flex items-center p-6 pt-0">
          <button onClick={onStartNew} className="w-full bg-blue-900 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded">
            Start New Quiz
          </button>
        </div>
      )}
    </div>
  );
}
