"use client"

import { useState } from "react"
import tecnologias from "@/app/data/tecnologias.json"

export default function Input(){

const [texto, setTexto] = useState("")
const [tecnologia, setTecnologia] = useState("")

const [tarefa, setTarefa] = useState("")
const [tarefas, setTarefas] = useState<string[]>([])

const [editando, setEditando] = useState(-1)
const [textoEdicao, setTextoEdicao] = useState("")

function inserir(){
    if(tarefa === ""){
        return
    }
    setTarefas([...tarefas, tarefa])
    setTarefa("")
}

function editar(i: number){
    setEditando(i)
    setTextoEdicao(tarefas[i])
}

function guardar(i: number){
    const novas = [...tarefas]
    novas[i] = textoEdicao
    setTarefas(novas)
    setEditando(-1)
}

function apagar(i: number){
    setTarefas(tarefas.filter((_, indice) => indice !== i))
}

return(
    <>
    <h3>Texto</h3>
    <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} className="bg-white" />
    <p>{texto}</p>

    <h3>Tecnologia</h3>
    <select value={tecnologia} onChange={(e) => setTecnologia(e.target.value)} className="bg-white">
        <option value="">Escolha uma tecnologia</option>
        {tecnologias.map((t) => (
            <option key={t.title} value={t.title}>{t.title}</option>
        ))}
    </select>
    <p>{tecnologia}</p>

    <h3>Tarefas</h3>
    <input type="text" value={tarefa} onChange={(e) => setTarefa(e.target.value)} className="bg-white" />
    <button onClick={inserir}>Inserir</button>

    <ul>
        {tarefas.map((t, i) => (
            <li key={i}>
                {editando === i ? (
                    <>
                    <input value={textoEdicao} onChange={(e) => setTextoEdicao(e.target.value)} className="bg-white" />
                    <button onClick={() => guardar(i)}>Guardar</button>
                    </>
                ) : (
                    <>
                    {t}
                    <button onClick={() => editar(i)}>Editar</button>
                    <button onClick={() => apagar(i)}>Apagar</button>
                    </>
                )}
            </li>
        ))}
    </ul>
    </>
)
}
