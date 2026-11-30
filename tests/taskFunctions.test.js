import { describe, it, expect } from 'vitest'
import {
    createTask,
    completeTask,
    deleteTask,
    countCompletedTasks
} from '../src/utils/taskFunctions'

describe('Task Manager', () => {
    it('ska skapa en uppgift med rätt information', () => {
        const task = createTask('Handla', 'Köp mjölk')

        expect(task.title).toBe('Handla')
        expect(task.description).toBe('Köp mjölk')
        expect(task.status).toBe('Pågående')
    })

    it('ska inte skapa en uppgift utan titel', () => {
        const task = createTask('', 'En beskrivning')

        expect(task).toBeNull()
    })

    it('ska ändra status till Slutförd', () => {
        const tasks = [{ id: 1, title: 'Plugga', status: 'Pågående' }]

        const result = completeTask(tasks, 1)

        expect(result[0].status).toBe('Slutförd')
    })

    it('ska kunna ta bort en uppgift', () => {
        const tasks = [
            { id: 1, title: 'Plugga' },
            { id: 2, title: 'Handla' }
        ]

        const result = deleteTask(tasks, 1)

        expect(result).toHaveLength(1)
        expect(result[0].id).toBe(2)
    })

    it('ska räkna antalet slutförda uppgifter korrekt', () => {
        const tasks = [
            { id: 1, status: 'Slutförd' },
            { id: 2, status: 'Pågående' },
            { id: 3, status: 'Slutförd' }
        ]

        expect(countCompletedTasks(tasks)).toBe(2)
    })
})
