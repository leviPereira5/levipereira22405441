"use client"

import { useEffect, useState } from "react"

interface ContadorPersonalizadoProps {
  title: string
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {

  const [likes, setLikes] = useState(0)

  useEffect(() => {
    setLikes(Number(localStorage.getItem(title) || 0))
  }, [title])

  function darLike() {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(title, String(novo))
  }

  return (
    <button onClick={darLike} className="bg-blue-500 text-white px-3 py-1 rounded">
      👍 {likes}
    </button>
  )
}
