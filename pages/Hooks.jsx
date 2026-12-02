import { useState, useEffect } from 'react'
import './Hooks.css'

export default function Hooks() {
  // ---------- useState ----------
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  // ---------- useEffect 1: يشتغل كل ما count يتغير ----------
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  // ---------- useEffect 2: تايمر مع cleanup ----------
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id) // cleanup
  }, [running])

  // ---------- useEffect 3: جلب بيانات مرة واحدة ----------
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, []) // مصفوفة فاضية = مرة واحدة بس

  return (
    <section className="hooks container">
      <h1>useState & useEffect</h1>

      <div className="card">
        <h2>1. Counter (useState)</h2>
        <p className="big">{count}</p>
        <div className="row">
          <button className="btn" onClick={() => setCount(count - 1)}>-</button>
          <button className="btn" onClick={() => setCount(0)}>Reset</button>
          <button className="btn" onClick={() => setCount(count + 1)}>+</button>
        </div>
        <p className="hint">شوف عنوان التبويب بيتغير (useEffect).</p>
      </div>

      <div className="card">
        <h2>2. Input (useState)</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name..."
        />
        <p>{name ? `Hello, ${name}!` : 'Hello, stranger!'}</p>
      </div>

      <div className="card">
        <h2>3. Timer (useEffect + cleanup)</h2>
        <p className="big">{seconds}s</p>
        <div className="row">
          <button className="btn" onClick={() => setRunning(!running)}>
            {running ? 'Pause' : 'Start'}
          </button>
          <button className="btn" onClick={() => { setRunning(false); setSeconds(0) }}>
            Reset
          </button>
        </div>
      </div>

      <div className="card">
        <h2>4. Fetch Data (useEffect)</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} <span className="hint">({u.email})</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}