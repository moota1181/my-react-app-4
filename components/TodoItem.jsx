import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(todo.text)

  const save = () => {
    const value = text.trim()
    if (value) onEdit(todo.id, value)
    else setText(todo.text)
    setEditing(false)
  }

  return (
    <li className={`todo-item ${todo.done ? 'done' : ''}`}>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />

      {editing ? (
        <input
          className="edit-input"
          value={text}
          autoFocus
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === 'Enter' && save()}
        />
      ) : (
        <span onDoubleClick={() => setEditing(true)}>{todo.text}</span>
      )}

      <div className="actions">
        <button onClick={() => setEditing(true)}>Edit</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </li>
  )
}