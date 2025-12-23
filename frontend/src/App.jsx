import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null);
const [draggingId, setDraggingId] = useState(null);

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!text.trim()) return;
    await axios.post("http://localhost:5000/api/todos", {
      text,
      completed: false,
    });
    setText("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await axios.put(`http://localhost:5000/api/todos/${todo._id}`, {
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const updateTodo = async (id) => {
    await axios.put(`http://localhost:5000/api/todos/${id}`, { text });
    setEditing(null);
    setText("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`);
    fetchTodos();
  };
const handleDrop = (targetId) => {
  const draggedIndex = todos.findIndex(t => t._id === draggingId);
  const targetIndex = todos.findIndex(t => t._id === targetId);

  if (draggedIndex === -1 || targetIndex === -1) return;

  const updated = [...todos];
  const [moved] = updated.splice(draggedIndex, 1);
  updated.splice(targetIndex, 0, moved);

  setTodos(updated);
  setDraggingId(null);
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Neon background blobs */}
      <div className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl -top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl bottom-0 right-0"></div>

      <div className="relative w-full max-w-md p-8 rounded-2xl
        bg-white/10 backdrop-blur-xl border border-white/20
        shadow-[0_0_40px_rgba(0,255,255,0.15)]">

        <h1 className="text-4xl font-extrabold text-center text-cyan-400 mb-6 drop-shadow">
          ⚡Todo-list
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 rounded-lg bg-black/40
              text-white placeholder-gray-400 outline-none
              border border-cyan-400/30 focus:border-cyan-400
              focus:shadow-[0_0_15px_rgba(0,255,255,0.5)]"
          />
          <button
            onClick={addTodo}
            className="px-5 rounded-lg font-semibold text-black
              bg-cyan-400 hover:bg-cyan-300 transition
              shadow-[0_0_20px_rgba(0,255,255,0.7)]"
          >
            Add
          </button>
        </div>

        {/* Todos */}
        <div className="space-y-3">
          {todos.map((todo) => (
            <div
  key={todo._id}
  draggable
  onDragStart={() => setDraggingId(todo._id)}
  onDragOver={(e) => e.preventDefault()}
  onDrop={() => handleDrop(todo._id)}
  className={`group flex items-center justify-between
    bg-black/30 px-4 py-3 rounded-lg
    border transition cursor-grab active:cursor-grabbing
    ${
      draggingId === todo._id
        ? "border-cyan-400 shadow-[0_0_20px_cyan] scale-105"
        : "border-white/10 hover:border-cyan-400/40"
    }`}
>

              <div className="flex items-center gap-3">
                {/* Custom Checkbox */}
                <button
                  onClick={() => toggleTodo(todo)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300
                    ${
                      todo.completed
                        ? "bg-cyan-400 border-cyan-400 shadow-[0_0_10px_cyan]"
                        : "border-gray-400"
                    }`}
                >
                  {todo.completed && (
                    <span className="w-2 h-2 bg-black rounded-full"></span>
                  )}
                </button>

                {editing === todo._id ? (
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="bg-transparent text-white outline-none border-b border-cyan-400"
                  />
                ) : (
                  <span
                    className={`text-white transition
                      ${
                        todo.completed
                          ? "line-through text-gray-400"
                          : ""
                      }`}
                  >
                    {todo.text}
                  </span>
                )}
              </div>

              <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition">
                {editing === todo._id ? (
                  <button
                    onClick={() => updateTodo(todo._id)}
                    className="text-green-400 hover:drop-shadow"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditing(todo._id);
                      setText(todo.text);
                    }}
                    className="text-yellow-400 hover:drop-shadow"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-400 hover:drop-shadow"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
