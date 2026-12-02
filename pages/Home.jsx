import { useState, useEffect } from 'react'
import TodoForm from '@/components/TodoForm'
import TodoItem from '@/components/TodoItem'
import './Home.css'

const FILTERS = ['all', 'active', 'done']

export default function Home() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos')) || []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) =>
    setTodos([{ id: Date.now(), text, done: false }, ...todos])

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id))

  const editTodo = (id, text) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)))

  const visible = todos.filter((t) =>
    filter === 'active' ? !t.done : filter === 'done' ? t.done : true
  )

  const remaining = todos.filter((t) => !t.done).length

  return (
    <section className="todo container">
      <h1>My Tasks</h1>
      <p className="subtitle">{remaining} task(s) remaining</p>

      <TodoForm onAdd={addTodo} />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {visible.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        ))}
      </ul>

      {visible.length === 0 && <p className="empty">Nothing here yet.</p>}
    </section>
  )
}