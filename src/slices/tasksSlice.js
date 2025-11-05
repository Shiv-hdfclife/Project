import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'


const TASKS_LOCAL_KEY = 'tasks_v1'


export const fetchInitialTasks = createAsyncThunk('tasks/fetchInitial', async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10')
    // map to our shape
    return res.data.map(t => ({
        id: 'api-' + t.id,
        title: t.title,
        description: '',
        priority: 'low',
        completed: !!t.completed,
        source: 'api',
    }))
})

const loadFromLocal = () => {
    try {
        const raw = localStorage.getItem(TASKS_LOCAL_KEY)
        if (!raw) return []
        return JSON.parse(raw)
    } catch (e) {
        return []
    }
}


const initialState = {
    items: loadFromLocal(),
    status: 'idle',
}


const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask(state, action) {
            state.items.unshift(action.payload)
        },
        updateTask(state, action) {
            const idx = state.items.findIndex(t => t.id === action.payload.id)
            if (idx >= 0) state.items[idx] = { ...state.items[idx], ...action.payload }
        },
        deleteTask(state, action) {
            state.items = state.items.filter(t => t.id !== action.payload)
        },
        toggleTask(state, action) {
            const t = state.items.find(x => x.id === action.payload)
            if (t) t.completed = !t.completed
        },
        setTasks(state, action) {
            state.items = action.payload
        }
    },
    extraReducers: builder => {
        builder
            .addCase(fetchInitialTasks.pending, (state) => { state.status = 'loading' })
            .addCase(fetchInitialTasks.fulfilled, (state, action) => {
                state.status = 'succeeded'
                // merge while keeping user tasks (local) first
                const existingIds = new Set(state.items.map(t => t.id))
                const merged = [...state.items]
                action.payload.forEach(p => {
                    if (!existingIds.has(p.id)) merged.push(p)
                })
                state.items = merged
            })
            .addCase(fetchInitialTasks.rejected, (state) => { state.status = 'failed' })
    }
})


export const { addTask, updateTask, deleteTask, toggleTask, setTasks } = tasksSlice.actions
export default tasksSlice.reducer