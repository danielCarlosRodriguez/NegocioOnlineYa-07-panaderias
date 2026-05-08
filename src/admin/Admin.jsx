import { useState, useEffect } from 'react'
import Login from './Login'
import Editor from './Editor'
import defaultContent from '../content/default.json'

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('admin_token') || '')
  const [content, setContent] = useState(null)

  useEffect(() => {
    if (!token) return
    fetch('/api/content')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setContent)
      .catch(() => setContent(defaultContent))
  }, [token])

  const handleLogin = (pwd) => {
    sessionStorage.setItem('admin_token', pwd)
    setToken(pwd)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token')
    setToken('')
    setContent(null)
  }

  if (!token) return <Login onLogin={handleLogin} />

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-sm">Cargando...</p>
      </div>
    )
  }

  return <Editor content={content} token={token} onLogout={handleLogout} />
}
