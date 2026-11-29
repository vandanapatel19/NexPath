import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { apiGenerateQuiz, apiSaveQuizResult } from "@/lib/api";
import QuizResult from "./quiz-result";
import useFetch from "@/hooks/use-fetch";
import { BarLoader } from "react-spinners";
import { cn, getButtonClassName } from "@/lib/utils";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const {
    loading: generatingQuiz,
    fn: generateQuizFn,
    data: quizData,
  } = useFetch(apiGenerateQuiz);

  const {
    loading: savingResult,
    fn: saveQuizResultFn,
    data: resultData,
    setData: setResultData,
  } = useFetch(apiSaveQuizResult);

  useEffect(() => {
    if (quizData) {
      setAnswers(new Array(quizData.length).fill(null));
    }
  }, [quizData]);

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === quizData[index].correctAnswer) {
        correct++;
      }
    });
    return (correct / quizData.length) * 100;
  };

  const finishQuiz = async () => {
    const score = calculateScore();
    try {
      await saveQuizResultFn(quizData, answers, score);
      toast.success("Quiz completed!");
    } catch (error) {
      toast.error(error.message || "Failed to save quiz results");
    }
  };

  const startNewQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowExplanation(false);
    generateQuizFn();
    setResultData(null);
  };

  if (generatingQuiz) {
    return <BarLoader className="mt-4" width={"100%"} color="gray" />;
  }

  // Show results if quiz is completed
  if (resultData) {
    return (
      <div className="mx-2">
        <QuizResult result={resultData} onStartNew={startNewQuiz} />
      </div>
    );
  }

  if (!quizData) {
    return (
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "mx-2 bg-[#0c1222]")}>
        <div className="flex flex-col space-y-1.5 p-6">
          <div className="font-semibold leading-none tracking-tight">Ready to test your knowledge?</div>
        </div>
        <div className="p-6 pt-0">
          <p className="text-muted-foreground">
            This quiz contains 10 questions specific to your industry and
            skills. Take your time and choose the best answer for each question.
          </p>
        </div>
        <div className="flex items-center p-6 pt-0">
          <button onClick={generateQuizFn} className={getButtonClassName({ className: "w-full" })}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  const question = quizData[currentQuestion];

  return (
    <div className={cn("rounded-xl border bg-card text-card-foreground shadow", "mx-2 bg-[#0c1222]")}>
      <div className="flex flex-col space-y-1.5 p-6">
        <div className="font-semibold leading-none tracking-tight">
          Question {currentQuestion + 1} of {quizData.length}
        </div>
      </div>
      <div className="p-6 pt-0 space-y-4">
        <p className="text-lg font-medium">{question.question}</p>
        <div
          role="radiogroup"
          aria-label={`Answers for question ${currentQuestion + 1}`}
          className="space-y-2"
        >
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <input
                type="radio"
                name={`quiz-answer-${currentQuestion}`}
                value={option}
                id={`option-${index}`}
                checked={answers[currentQuestion] === option}
                onChange={() => handleAnswer(option)}
                className="h-4 w-4 shrink-0 cursor-pointer rounded-full border border-blue-500/20 hover:border-blue-500/40 bg-[#080D19] text-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-background"
              />
              <label htmlFor={`option-${index}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                {option}
              </label>
            </div>
          ))}
        </div>

        {showExplanation && (
          <div className="mt-4 p-4 bg-blue-800/10 border border-blue-500/30 rounded-lg">
            <p className="font-medium">Explanation:</p>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        )}
      </div>
      <div className={cn("flex items-center p-6 pt-0", "justify-between")}>
        {!showExplanation && (
          <button
            onClick={() => setShowExplanation(true)}
            className="bg-blue-700 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded"
            disabled={!answers[currentQuestion]}
          >
            Show Explanation
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!answers[currentQuestion] || savingResult}
          className="ml-auto bg-blue-700 border border-blue-500 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded"
        >
          {savingResult && (
            <BarLoader className="mt-4" width={"100%"} color="white" />
          )}
          {currentQuestion < quizData.length - 1
            ? "Next Question"
            : "Finish Quiz"}
        </button>
      </div>
    </div>
  );
}
