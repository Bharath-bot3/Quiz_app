
const QuizQ = ({ question,questionNumber, handleAnswer }) => {
  return (
    <div>
      <p>{questionNumber}. {question.text}</p>

      <div id="options" className="flex items-center justify-center m-5 gap-20">
        {question.options.map((option, i) => (
          <button
            key={i}
            className="bg-black border border-gray-300 rounded px-4 py-2 m-2 hover:bg-gray-700 shadow-sm shadow-white"
            onClick={() => handleAnswer(option.isCorrect)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};


export default QuizQ;
