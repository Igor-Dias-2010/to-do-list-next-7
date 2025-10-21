"use client"

import { useState } from 'react'

export default function List() {
    const maxCharacters = 30
    const [language, setLanguage] = useState("en")

    const [tasks, setTasks] = useState([])
    const [input, setInput] = useState("")
    const [error, setError] = useState("")

    const texts = {
        en: {
            title: "To-do list",
            placeholder: "Type a task",
            add: "Add",
            clear: "Clear all",
            error: "Please, fill in this field"
        },
        pt: {
            title: "Lista de tarefas",
            placeholder: "Digite uma tarefa",
            add: "Adicionar",
            clear: "Limpar tudo",
            error: "Por favor, preencha este campo"
        }
    }

    const handleClick = (e) => {
        if (e.key === 'Enter') add()
    }

    const handleInputChange = (e) => setInput(e.target.value)

    function add() {
        if (input.trim() === "") {
            setError(texts[language].error)

            // setTimeout(() => setError(""), 3000)
            return

        }
        setTasks([...tasks, input])
        setInput("")
    }
    function clearAll() {
        setTasks([])
        setInput("")
    }
    function clearError(){
        setError("")
    }

    return (
        <div>
            <div className='language'>
                <button onClick={() => setLanguage("en")}>EN 🇺🇸</button>
                <button onClick={() => setLanguage("pt")}>PT 🇧🇷</button>
            </div>
            <h1>{texts[language].title}</h1>
            {error && <p className='empty'>{error}</p>}
            {input.length >= maxCharacters && (
                <p className='warning'>{`You've reached the limit of ${maxCharacters} characters`}</p>
            )}
            <div className='counter-main'>
                <p className='counter'>{input.length}/{maxCharacters} characters</p>
                <p className='counter'>{`You have ${tasks.length} task(s)`}</p>
                <div className='main'>
                    <input type="text" placeholder={texts[language].placeholder} value={input} onChange={handleInputChange} onKeyDown={handleClick} maxLength={maxCharacters} />
                    <button onClick={add}>{texts[language].add}</button>
                    <button onClick={clearAll}>{texts[language].clear}</button>
                    <button onClick={clearError}>clear error (apagar depois)</button>
                </div>
            </div>
            <ul>
                {tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                ))}
            </ul>
        </div>
    )
}
