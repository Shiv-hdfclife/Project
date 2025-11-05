import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../slices/authSlice'
import tasksReducer from '../slices/tasksSlice'


const store = configureStore({
reducer: {
auth: authReducer,
tasks: tasksReducer,
},
})


// persist tasks slice to localStorage
store.subscribe(() => {
try {
const state = store.getState()
const tasks = state.tasks.items
localStorage.setItem('tasks_v1', JSON.stringify(tasks))
} catch (e) {
console.warn('Failed to persist tasks', e)
}
})


export default store