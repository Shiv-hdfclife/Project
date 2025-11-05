import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchInitialTasks, addTask, deleteTask, toggleTask } from '../slices/tasksSlice'
import Header from '../components/hEADER.JSX'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { nanoid } from 'nanoid'


export default function Dashboard() {
    const dispatch = useDispatch()
    const tasks = useSelector(s => s.tasks.items)
    const status = useSelector(s => s.tasks.status)
    const [filter, setFilter] = useState('all')


    useEffect(() => { dispatch(fetchInitialTasks()) }, [dispatch])


    const filtered = useMemo(() => {
        if (filter === 'all') return tasks
        if (filter === 'completed') return tasks.filter(t => t.completed)
        return tasks.filter(t => !t.completed)
    }, [tasks, filter])


    const handleAdd = (payload) => {
        const t = { id: 'local-' + nanoid(), ...payload, completed: false }
        dispatch(addTask(t))
    }


    const handleDelete = (id) => dispatch(deleteTask(id))
    const handleToggle = (id) => dispatch(toggleTask(id))


    return (
        <div className="min-h-screen">
            <Header />
            <main className="max-w-4xl mx-auto p-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <section className="bg-white p-4 rounded shadow">
                        <h3 className="font-semibold mb-2">Add Task</h3>
                        <TaskForm onAdd={handleAdd} />
                    </section>


                    <section className="bg-white p-4 rounded shadow">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold">Tasks</h3>
                            <div className="space-x-2">
                                <button onClick={() => setFilter('all')} className={`px-2 py-1 rounded ${filter === 'all' ? 'bg-slate-200' : ''}`}>All</button>
                                <button onClick={() => setFilter('completed')} className={`px-2 py-1 rounded ${filter === 'completed' ? 'bg-slate-200' : ''}`}>Completed</button>
                                <button onClick={() => setFilter('pending')} className={`px-2 py-1 rounded ${filter === 'pending' ? 'bg-slate-200' : ''}`}>Pending</button>
                            </div>
                        </div>


                        {status === 'loading' && <div>Loading initial tasks...</div>}
                        <TaskList tasks={filtered} onDelete={handleDelete} onToggle={handleToggle} />
                    </section>
                </div>
            </main>
        </div>
    )
}