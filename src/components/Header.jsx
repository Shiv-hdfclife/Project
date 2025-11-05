import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../slices/authSlice'
import { useNavigate } from 'react-router-dom'


export default function Header() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const user = useSelector(s => s.auth.user)


    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }


    return (
        <header className="bg-white shadow">
            <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
                <div className="text-lg font-bold">Personal Task Manager</div>
                <div className="flex items-center gap-4">
                    <div className="text-sm text-slate-600">{user?.email}</div>
                    <button onClick={handleLogout} className="px-3 py-1 rounded bg-rose-500 text-white">Logout</button>
                </div>
            </div>
        </header>
    )
}