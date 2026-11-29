import React, { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import QuizResult from "./quiz-result";
import { cn, getButtonClassName } from "@/lib/utils";

export default function QuizList({ assessments }) {
  const navigate = useNavigate();
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedQuiz && !dialog.open) {
      dialog.showModal();
    } else if (!selectedQuiz && dialog.open) {
      dialog.close();
    }
  }, [selectedQuiz]);

  return (
    <>
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "bg-[#0c1222]")}>
        <div className="flex flex-col space-y-1.5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="leading-none tracking-tight gradient-title text-3xl md:text-4xl font-bold">
                Recent Quizzes
              </div>
              <div className="text-sm text-muted-foreground">
                Review your past quiz performance
              </div>
            </div>
            <button onClick={() => navigate("/interview/mock")} className="h-10 w-30 bg-blue-900 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded">
              Start New Quiz
            </button>
          </div>
        </div>
        <div className="p-6 pt-0">
          <div className="space-y-4 ">
            {(!assessments || assessments.length === 0) && (
              <p className="text-muted-foreground text-center py-6">
                No quizzes taken yet. Click &quot;Start New Quiz&quot; above to practice!
              </p>
            )}
            {assessments?.map((assessment, i) => (
              <div
                key={assessment._id || assessment.id || i}
                className={cn("rounded-xl border bg-card text-card-foreground shadow", "cursor-pointer bg-[#181c30] hover:bg-[#1e2440] ")}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                onClick={() => setSelectedQuiz(assessment)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedQuiz(assessment);
                  }
                }}
              >
                <div className="flex flex-col space-y-1.5 p-6">
                  <div className="font-semibold leading-none tracking-tight gradient-title text-2xl ">
                    Quiz {i + 1}
                  </div>
                  <div className="text-sm text-muted-foreground flex justify-between w-full">
                    <div className="text-blue-500">Score: {Number(assessment.quizScore).toFixed(1)}%</div>
                    <div>
                      {format(
                        new Date(assessment.createdAt),
                        "MMMM dd, yyyy HH:mm"
                      )}
                    </div>
                  </div>
                </div>
                {assessment.improvementTip && (
                  <div className="p-6 pt-0">
                    <p className="text-sm text-muted-foreground">
                      {assessment.improvementTip}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Quiz results"
        onClose={() => setSelectedQuiz(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="fixed left-1/2 top-1/2 m-0 w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border bg-background p-6 text-foreground shadow-lg backdrop:bg-black/80 sm:rounded-lg"
      >
          <button
            type="button"
            aria-label="Close quiz results"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <X className="h-4 w-4" />
          </button>
          <QuizResult
            result={selectedQuiz}
            hideStartNew
            onStartNew={() => {
              dialogRef.current?.close();
              navigate("/interview/mock");
            }}
          />
      </dialog>
    </>
  );
}
