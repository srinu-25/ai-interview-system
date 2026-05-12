import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Interview() {

  const questions = [
    "What is OOP?",
    "What is Python?",
    "What is React?"
  ];

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");

  const navigate = useNavigate();

  function nextQuestion() {

    console.log("User Answer:", answer);

    setAnswer("");

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      navigate("/result");
    }

  }

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">

      <div className="bg-white p-10 rounded-xl shadow-lg w-[500px]">

        <h1 className="text-3xl font-bold text-center mb-8">
          Interview Page
        </h1>

        <h2 className="text-xl font-semibold mb-6">
          {questions[index]}
        </h2>

        <textarea
          rows="6"
          placeholder="Type your answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full border p-4 rounded mb-6"
        />

        <button
          onClick={nextQuestion}
          className="w-full bg-blue-500 text-white py-3 rounded"
        >
          Next Question
        </button>

      </div>

    </div>
  );
}

export default Interview;