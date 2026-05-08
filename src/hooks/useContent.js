import { useState, useEffect } from 'react'
import defaultContent from '../content/default.json'

export function useContent() {
  const [content, setContent] = useState(defaultContent)

  useEffect(() => {
    fetch('/api/content')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setContent)
      .catch(() => {})
  }, [])

  return content
}
