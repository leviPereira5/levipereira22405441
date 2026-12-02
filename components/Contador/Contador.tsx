"use client"

import { useEffect, useState } from "react"

export default function Contador(){

const [valor, setValor] = useState(0);

const [historico, setHistorico] = useState<number[]>([0])

useEffect(() => {
    setValor(Number(localStorage.getItem("valor") || 0))
    setHistorico(JSON.parse(localStorage.getItem("historico") || "[0]"))
}, [])

function mudar(novo: number){
    if(novo < 0 || novo > 10){
        return
    }

    const novoHistorico = [...historico, novo]

    setValor(novo)
    setHistorico(novoHistorico)

    localStorage.setItem("valor", String(novo))
    localStorage.setItem("historico", JSON.stringify(novoHistorico))
}

function limparHistorico(){
    setHistorico([valor])
    localStorage.setItem("historico", JSON.stringify([valor]))
}

let cor = "green"

if (valor <= 3){
    cor = "red"
} else if (valor <= 7){
    cor = "yellow"
}

return(
    <>
    <h2 style={{color: cor}}>{valor}</h2>

    <button onClick={() => mudar(valor + 1)} style={{ margin: 5, padding: 5 }}>+</button>
    <button onClick={() => mudar(valor - 1)} style={{ margin: 5, padding: 5 }}>-</button>
    <button onClick={() => mudar(0)} style={{ margin: 5, padding: 5 }}>Reset</button>

    <h3 className="mt-4 font-bold">Histórico</h3>
    <ul className="flex flex-wrap gap-2">
       {historico.map((v, i) => (
          <li key={i} className="bg-white px-2 rounded">{v}</li>
        ))}
    </ul>
    <button onClick={limparHistorico} style={{ margin: 5, padding: 5 }}>Limpar histórico</button>
    </>
)
}