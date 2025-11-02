import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get('http://127.0.0.1:8000/api/todos/');
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    await axios.post('http://127.0.0.1:8000/api/todos/', { title, completed: false });
    setTitle('');
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await axios.put(`http://127.0.0.1:8000/api/todos/${todo.id}/`, {
      ...todo,
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/todos/${id}/`);
    fetchTodos();
  };

  return (
    <div className="h-screen w-full flex justify-center items-center bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
      <div className="bg-white/30 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-md text-center border border-white/40">
        <h1 className="text-4xl font-extrabold text-white drop-shadow mb-6">
          📝 To-Do List
        </h1>

        {/* Input Section */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <input
            type="text"
            placeholder="নতুন কাজ লিখুন..."
            className="flex-grow bg-white/70 text-gray-800 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition duration-300"
          >
            ➕
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3 max-h-80 overflow-y-auto">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-white/60 border border-gray-200 p-3 rounded-xl shadow hover:scale-[1.02] transition-transform duration-200"
            >
              <span
                onClick={() => toggleTodo(todo)}
                className={`cursor-pointer text-lg font-medium ${
                  todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {todos.length === 0 && (
          <p className="text-white/90 mt-4">কোন কাজ নেই 😴</p>
        )}

        {/* Footer */}
        <p className="text-sm text-white/80 mt-6">❤️ তৈরি করেছেন আপনার নাম</p>
      </div>
    </div>
  );
}

export default App;
