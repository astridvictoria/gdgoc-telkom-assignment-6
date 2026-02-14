import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Ambil data dari localStorage saat pertama load
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Simpan ke localStorage setiap todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (task === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Todo Page</h1>

      <input
        className="border p-2 mr-2"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Tambah tugas..."
      />

      <button
        onClick={addTodo}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Tambah
      </button>

      <ul className="mt-4">
        {todos.map((todo, index) => (
          <li key={index} className="bg-white p-2 mb-2 rounded shadow">
            {todo}
          </li>
        ))}
      </ul>

      <Link
        to="/profile"
        className="inline-block mt-6 bg-green-500 text-white px-4 py-2 rounded"
      >
        Ke Profile
      </Link>
    </div>
  );
}