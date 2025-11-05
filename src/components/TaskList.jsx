import React from 'react'


function PriorityPill({ p }) {
const map = { low: 'bg-green-100 text-green-800', medium: 'bg-yellow-100 text-yellow-800', high: 'bg-rose-100 text-rose-800' }
return <span className={`inline-block px-2 py-0.5 text-xs rounded ${map[p]}`}>{p}</span>
}


export default function TaskList({ tasks, onDelete, onToggle }) {
if (!tasks || tasks.length === 0) return <div className="text-slate-500">No tasks</div>


return (
<div className="space-y-3">
{tasks.map(t => (
<div key={t.id} className={`p-3 rounded border ${t.completed ? 'bg-slate-50' : 'bg-white'}`}>
<div className="flex justify-between items-start">
<div>
<div className="flex items-center gap-3">
<input type="checkbox" checked={!!t.completed} onChange={() => onToggle(t.id)} />
<h4 className={`font-semibold ${t.completed ? 'line-through text-slate-500' : ''}`}>{t.title}</h4>
<PriorityPill p={t.priority || 'low'} />
</div>
{t.description && <p className="text-sm text-slate-600 mt-1">{t.description}</p>}
</div>
<div className="flex flex-col items-end gap-2">
<button onClick={() => onDelete(t.id)} className="text-sm px-2 py-1 rounded bg-rose-500 text-white">Delete</button>
<div className="text-xs text-slate-400">{t.source === 'api' ? 'Imported' : 'Local'}</div>
</div>
</div>
</div>
))}
</div>
)
}