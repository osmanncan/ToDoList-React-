import { useState, useEffect } from 'react';
import './App.css'
const stored = JSON.parse(localStorage.data || '{}');


export default function App() {
const [todos, setTodos] = useState(stored.todos || []);
const [error, setError] = useState('');
const [completed, setCompleted] = useState(stored.completed || []);
const [theme, setTheme] = useState(stored.theme || 'light')

useEffect(() => {
document.body.className = theme;
}, [theme]);

function toggleTheme() {
const newTheme = theme === 'light' ? 'dark' : 'light';setTheme(newTheme);

localStorage.data = JSON.stringify(
{
todos,
theme: newTheme,
completed
});
}

  
function handleSubmit(e){
e.preventDefault();

  const formData = new FormData(e.target);
  const formObj = Object.fromEntries(formData);
  const todo = formObj.todo.trim();

  if(!todo){
    setError('Boş todo eklenemez.');
    return;
  }
  const newTodos = [...todos, todo];
  setTodos(newTodos);

  setError('');
  localStorage.data = JSON.stringify({
    todos: newTodos,
    theme,
    completed
  });

  e.target.reset();
  const input = document.querySelector('input[name="todo"]');
  if (input) input.focus();

  }



// Todo Delete
 function handleDelete(index){

  const newTodos = todos.filter((_, i) => i !== index);
  const newCompleted = completed.filter((_, i) => i !== index);

  setTodos(newTodos);
  setCompleted(newCompleted);

  localStorage.data = JSON.stringify({
  todos: newTodos,
  theme,
  completed: newCompleted
  });
 }

 return (
    <>
<div className="container">
  <h1>To do List</h1>

  <button className="theme-toggle" onClick={toggleTheme}>
    {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
  </button>

  <form onSubmit={handleSubmit} autoComplete="off" className="todo-form">
    <input type="text" name="todo" placeholder="Bugün ne yapacaksın?" />
    <button>Ekle</button>
  </form>

  {error && <p className="error-message">{error}</p>}

  <ul className="todo-list">
    {todos.map((todo, i) => (
      <li key={i} className="todo-item">
        {todo}
        <button onClick={() => handleDelete(i)}>❌</button>
      </li>
    ))}
  </ul>
</div>
</>
);
}


