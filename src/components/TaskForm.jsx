import React, { useState } from 'react'


export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('medium')


    const submit = (e) => {
        e.preventDefault()
        if (!title.trim()) return
        onAdd({ title: title.trim(), description: description.trim(), priority })
        setTitle('')
        setDescription('')
        setPriority('medium')
    }


    return (
        <form onSubmit={submit} className="space-y-3">
            <div>
                <label className="block text-sm">Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>
            <div>
                <label className="block text-sm">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>
            <div>
                <label className="block text-sm">Priority</label>
                <select value={priority} onChange={e => setPriority(e.target.value)} className="mt-1 w-full border rounded px-3 py-2">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <div>
                <button type="submit" className="px-4 py-2 rounded bg-sky-600 text-white">Add Task</button>
            </div>
        </form>
    )
}