import { Link } from "react-router-dom";

export default function Profile() {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Profile Page</h1>

      <div className="bg-white p-4 rounded shadow">
        <p className="text-lg">
          Total Todo Kamu: 
          <span className="font-bold ml-2">{todos.length}</span>
        </p>
      </div>

      <Link
        to="/"
        className="inline-block mt-6 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Kembali ke Todo
      </Link>
    </div>
  );
}