import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  function startInterview() {
    navigate("/interview");
  }

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">

      <div className="bg-white p-10 rounded-xl shadow-lg text-center w-96">

        <h1 className="text-4xl font-bold mb-6">
          Dashboard
        </h1>

        <p className="mb-6 text-gray-600">
          Welcome to AI Interview Preparation System
        </p>

        <button
          onClick={startInterview}
          className="bg-green-500 text-white px-6 py-3 rounded w-full"
        >
          Start Interview
        </button>

      </div>

    </div>
  );
}

export default Dashboard;