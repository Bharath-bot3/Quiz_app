import React from "react";

const Result = ({ score, total, answers, handleReset }) => {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Quiz Result</h2>
      <p className="text-lg mb-2">You scored {score} out of {total}</p>

      <div className="mt-4 text-left">
        <h3 className="text-lg font-semibold mb-2">Your Answers:</h3>
        <ul className="list-disc list-inside">
          {answers.map((ans, i) => (
            <li key={i}>
              Question {i + 1}: {ans === 1 ? "Correct ✅" : "Wrong ❌"}
            </li>
          ))}
        </ul>
      </div>
      <button className="mt-4 border-1 border-white rounded-md px-3 py-1 font-bold text-[17px] bg-gray-500 hover:bg-gray-50 text-black" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};

export default Result;
