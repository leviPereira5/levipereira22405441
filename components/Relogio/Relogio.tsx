"use client"

import { useEffect, useState } from "react"

export default function Relogio(){

const [hora, setHora] = useState("")

useEffect(() => {
    const intervalo = setInterval(() => {
        setHora(new Date().toLocaleTimeString())
    }, 1000)

    return () => clearInterval(intervalo)
}, [])

return <p>{hora}</p>
}
