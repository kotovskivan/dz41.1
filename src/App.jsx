import React, { useEffect, useMemo, useState } from "react"
import axios from "axios"

function AxiosFetcher() {
  const [userId, setUserId] = useState(1)
  const [state, setState] = useState({ status: "idle", data: null, error: "" })

  useEffect(() => {
    const controller = new AbortController()
    async function run() {
      setState({ status: "loading", data: null, error: "" })
      try {
        const res = await axios.get("/data/users.json", { signal: controller.signal, timeout: 10000 })
        const found = Array.isArray(res.data) ? res.data.find(u => u.id === Number(userId)) : null
        if (!found) throw new Error("Користувача не знайдено")
        setState({ status: "success", data: found, error: "" })
      } catch (e) {
        if (axios.isCancel(e)) return
        const msg = e?.response?.status ? `Помилка ${e.response.status}` : (e?.message || "Помилка")
        setState({ status: "error", data: null, error: msg })
      }
    }
    run()
    return () => controller.abort()
  }, [userId])

  return (
    <div className="card">
      <h2 className="title">Дані користувача</h2>
      <div className="controls">
        <label>Користувач ID</label>
        <select className="select" value={userId} onChange={(e)=>setUserId(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
          <option value={5}>5</option>
          <option value={6}>6</option>
          <option value={7}>7</option>
          <option value={8}>8</option>
          <option value={9}>9</option>
          <option value={10}>10</option>
        </select>
        <button className="button" onClick={()=>setUserId((v)=>v)}>Рефетч</button>
      </div>
      {state.status === "idle" && <p className="muted">Готово до завантаження</p>}
      {state.status === "loading" && <p className="muted">Завантаження даних…</p>}
      {state.status === "error" && <p className="error">{state.error}</p>}
      {state.status === "success" && state.data && (
        <div>
          <p><b>Ім'я:</b> {state.data.name}</p>
          <p className="muted">{state.data.email}</p>
          <p className="muted">{state.data.phone}</p>
          <p className="muted">{state.data.company?.name}</p>
        </div>
      )}
    </div>
  )
}

function PostsFetcher() {
  const [userId, setUserId] = useState(1)
  const [state, setState] = useState({ status: "idle", data: [], error: "" })
  const url = useMemo(() => `/data/posts.json`, [])

  useEffect(() => {
    const controller = new AbortController()
    async function run() {
      setState({ status: "loading", data: [], error: "" })
      try {
        const res = await axios.get(url, { signal: controller.signal })
        const arr = Array.isArray(res.data) ? res.data.filter(p => p.userId === Number(userId)) : []
        setState({ status: "success", data: arr, error: "" })
      } catch (e) {
        if (axios.isCancel(e)) return
        const msg = e?.response?.status ? `Помилка ${e.response.status}` : (e?.message || "Помилка")
        setState({ status: "error", data: [], error: msg })
      }
    }
    run()
    return () => controller.abort()
  }, [url, userId])

  return (
    <div className="card">
      <h2 className="title">Пости за користувачем</h2>
      <div className="controls">
        <label>Користувач ID</label>
        <input className="input" type="number" min="1" max="10" value={userId} onChange={(e)=>setUserId(Number(e.target.value)||1)} />
      </div>
      {state.status === "loading" && <p className="muted">Завантаження даних…</p>}
      {state.status === "error" && <p className="error">{state.error}</p>}
      {state.status === "success" && (
        <ul className="list">
          {state.data.slice(0,10).map(p => (
            <li key={p.id} className="item">
              <div style={{fontWeight:600}}>{p.title}</div>
              <div className="muted">ID: {p.id}</div>
              <div>{p.body}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function App() {
  return (
    <div className="wrapper">
      <h1 className="h1">ДЗ 41.1: useEffect і Axios (українські дані)</h1>
      <AxiosFetcher />
      <PostsFetcher />
    </div>
  )
}
