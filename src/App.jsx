import React, { useState } from "react";
import questions from "./Questions";
import QuizQ from "./QuizQ";
import Result from "./Result";

const App = () => {
  const [CurrentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswers = (isCorrect) => {
    const newAnswer = [...answer, isCorrect ? 1 : 0];
    setAnswer(newAnswer);
    if (CurrentQuestion >= questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((CurrentQuestion) => CurrentQuestion + 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setShowResult(false);
    setAnswer([]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-r from-slate-600 to-slate-900 justify-center items-center">
      <div className="bg-gradient-to-r from-slate-900 to-slate-600 shadow-2xl text-white max-w-md w-full rounded-lg p-6">
        <h2 className="text-center text-[30px] font-bold mb-4">Quiz</h2>
        <div>
          {!showResult && (
            <QuizQ
              question={questions[CurrentQuestion]}
              questionNumber={CurrentQuestion + 1}
              handleAnswer={handleAnswers}
            />
          )}
          {showResult && (
            <Result
              score={answer.reduce((a, b) => a + b, 0)}
              total={questions.length}
              answers={answer}
              handleReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
