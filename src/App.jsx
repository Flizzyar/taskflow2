import { useState, useEffect } from 'react'
import './App.css'
import {
    createTask,
    completeTask,
    deleteTask,
    countCompletedTasks
} from './utils/taskFunctions'
import { logEvent } from './utils/logger'

function App() {
    const [tasks, setTasks] = useState(
        () => JSON.parse(localStorage.getItem('tasks')) || []
    )
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [filter, setFilter] = useState('Alla')
    const [createdCount, setCreatedCount] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const [simulateError, setSimulateError] = useState(false)

    useEffect(() => {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks))
        } catch (error) {
            logEvent('ERROR', error.message)
            setErrorCount((count) => count + 1)
        }
    }, [tasks])

    const addTask = (e) => {
        e.preventDefault()

        const newTask = createTask(title, description)
        if (!newTask) return

        if (simulateError) {
            const error = new Error(
                'Simulerat fel: uppgiften kunde inte sparas'
            )
            logEvent('ERROR', error.message)
            setErrorCount((count) => count + 1)
            return
        }

        setTasks((current) => [...current, newTask])
        setCreatedCount((count) => count + 1)
        logEvent('TASK_CREATED', `Uppgift skapad: ${newTask.title}`)

        setTitle('')
        setDescription('')
    }

    const finishTask = (id) => {
        setTasks((current) => completeTask(current, id))
    }

    const removeTask = (id) => {
        const task = tasks.find((task) => task.id === id)

        setTasks((current) => deleteTask(current, id))

        if (task) {
            logEvent('TASK_DELETED', `Uppgift borttagen: ${task.title}`)
        }
    }

    const completed = countCompletedTasks(tasks)

    const filteredTasks = tasks.filter(
        (task) => filter === 'Alla' || task.status === filter
    )

    return (
        <div className="app">
            <header className="header">
                <div className="logo">✓ TaskFlow</div>
                <h1>Få saker gjorda.</h1>
                <p>Planera dina uppgifter och håll koll på dina framsteg.</p>

                <div className="stats">
                    <div className="stat-card">
                        <span>Totalt antal uppgifter</span>
                        <h2>{tasks.length}</h2>
                    </div>
                    <div className="stat-card">
                        <span>Slutförda uppgifter</span>
                        <h2>{completed}</h2>
                    </div>
                </div>
            </header>

            <main className="content">
                <div className="top-panels">
                    <section className="form-card">
                        <h2>+ Skapa ny uppgift</h2>

                        <form onSubmit={addTask}>
                            <input
                                type="text"
                                placeholder="Uppgiftens titel..."
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />

                            <textarea
                                placeholder="Beskriv uppgiften..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />

                            <button className="add-button" type="submit">
                                + Lägg till uppgift
                            </button>
                        </form>
                    </section>

                    <section className="form-card monitoring">
                        <h2>Övervakning</h2>
                        <div className="monitor-item">
                            <span>Skapade uppgifter</span>
                            <strong>{createdCount}</strong>
                        </div>
                        <div className="monitor-item">
                            <span>Antal fel</span>
                            <strong>{errorCount}</strong>
                        </div>
                        <label className="simulation-toggle">
                            <input
                                type="checkbox"
                                checked={simulateError}
                                onChange={(e) =>
                                    setSimulateError(e.target.checked)
                                }
                            />
                            Simulera sparfel
                        </label>
                    </section>
                </div>

                <section className="task-section">
                    <div className="task-heading">
                        <h2>Mina uppgifter</h2>
                        <span>{filteredTasks.length} uppgifter</span>
                    </div>

                    <div className="filters">
                        {['Alla', 'Pågående', 'Slutförd'].map((item) => (
                            <button
                                key={item}
                                className={filter === item ? 'active' : ''}
                                onClick={() => setFilter(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {filteredTasks.length === 0 ? (
                        <div className="empty">
                            <div className="empty-icon">✓</div>
                            <h3>Inga uppgifter här ännu</h3>
                            <p>Skapa en ny uppgift för att komma igång!</p>
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <div className="task-card" key={task.id}>
                                <div className="task-top">
                                    <h3>{task.title}</h3>
                                    <span
                                        className={`status ${
                                            task.status === 'Slutförd'
                                                ? 'completed'
                                                : 'pending'
                                        }`}
                                    >
                                        {task.status}
                                    </span>
                                </div>

                                <p>
                                    {task.description || 'Ingen beskrivning.'}
                                </p>

                                <div className="task-actions">
                                    {task.status === 'Pågående' && (
                                        <button
                                            className="complete-button"
                                            onClick={() => finishTask(task.id)}
                                        >
                                            ✓ Slutför
                                        </button>
                                    )}
                                    <button
                                        className="delete-button"
                                        onClick={() => removeTask(task.id)}
                                    >
                                        Ta bort
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </section>
            </main>

            <footer>TaskFlow</footer>
        </div>
    )
}

export default App
