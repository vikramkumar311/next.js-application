"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState("")

  const fetchUsers = async () => {
    const res = await fetch("/api/users")
    const data = await res.json()
    setUsers(data)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const addUser = async () => {
    await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({ name }),
      headers: {
        "Content-Type": "application/json"
      }
    })

    setName("")
    fetchUsers()
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Users</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button onClick={addUser}>Add User</button>

      <ul>
        {users.map((user: any) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}