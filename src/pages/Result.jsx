function Result() {

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">

      <div className="bg-white p-10 rounded-xl shadow-lg text-center w-96">

        <h1 className="text-4xl font-bold mb-6 text-green-600">
          Interview Finished
        </h1>

        <h2 className="text-2xl mb-4">
          Your Score: 8 / 10
        </h2>

        <p className="text-gray-600">
          Great job! Keep practicing to improve your interview skills.
        </p>

      </div>

    </div>
  );
}

export default Result;