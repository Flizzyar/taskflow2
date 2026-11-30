export function createTask(title, description) {
    if (!title.trim()) return null

    return {
        id: Date.now(),
        title: title.trim(),
        description,
        status: 'Pågående'
    }
}

export function completeTask(tasks, id) {
    return tasks.map((task) =>
        task.id === id ? { ...task, status: 'Slutförd' } : task
    )
}

export function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id)
}

export function countCompletedTasks(tasks) {
    return tasks.filter((task) => task.status === 'Slutförd').length
}
