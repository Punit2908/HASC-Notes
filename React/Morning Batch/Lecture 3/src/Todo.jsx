import { useState } from 'react';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  function addToTodo(e) {
    e.preventDefault();
    if (input.trim() != '') {
      const todo = {
        id: Date.now(),
        task: input,
      };
      todos.push(todo);
      setTodos(todos);
      setInput('');
      console.log(todos);
    } else {
      console.log('Hello');
      return;
    }
  }

  function handleClick(id) {
    setTodos(todos.filter((t) => t.id != id));
  }
  return (
    <div className="flex justify-center flex-col items-center">
      <h1>Todo List</h1>
      <form onSubmit={(e) => addToTodo(e)}>
        <input
          type="text"
          placeholder="Add Todo"
          className="border px-4 py-3 m-3 rounded-2xl outline-none text-lg"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-amber-400 hover:bg-amber-500 cursor-pointer rounded-2xl px-6 py-3 font-bold text-lg text-white"
          type="submit"
        >
          Add
        </button>
      </form>
      <div>
        {todos.map((todo, index) => (
          <div
            key={index}
            className="bg-gray-100 px-4 py-3 m-3 rounded-2xl flex items-center justify-between w-[400px]"
          >
            <p>{todo.task}</p>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded-md"
              onClick={() => handleClick(todo.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Todo;
