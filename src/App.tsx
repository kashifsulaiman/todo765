import React, { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState<string>('');

  const addTodo = () => {
    if (newTodo.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const toggleComplete = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md md:max-w-lg lg:max-w-xl">
        <h1 className="text-2xl font-bold text-blue-800 mb-4 text-center">Todo App</h1>
        <div className="flex mb-4">
          <input 
            type="text" 
            value={newTodo} 
            onChange={(e) => setNewTodo(e.target.value)} 
            className="flex-grow p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Add a new task"
          />
          <button 
            onClick={addTodo} 
            className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>
        <ul className="space-y-3">
          {todos.map(todo => (
            <li 
              key={todo.id} 
              className={`flex items-center justify-between p-3 bg-gray-50 rounded-lg ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}
            >
              <span onClick={() => toggleComplete(todo.id)} className="cursor-pointer flex-grow">
                {todo.text}
              </span>
              <button 
                onClick={() => deleteTodo(todo.id)} 
                className="text-red-500 hover:text-red-700 transition ml-2"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
        {todos.length === 0 && <p className="text-center text-gray-500 mt-4">No tasks yet. Add one above!</p>}
      </div>
    </div>
  );
};

export default App;