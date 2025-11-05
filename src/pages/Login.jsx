import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginSuccess } from '../slices/authSlice'


export default function LoginPage() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const dispatch = useDispatch()
const navigate = useNavigate()


const handleLogin = (e) => {
e.preventDefault()
// Simple mock authentication
const user = { email }
dispatch(loginSuccess(user))
navigate('/dashboard')
}


return (
<div className="min-h-screen flex items-center justify-center p-6">
<div className="w-full max-w-md">
<div className="bg-white p-6 rounded-2xl shadow">
<h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
<form onSubmit={handleLogin} className="space-y-4">
<div>
<label className="block text-sm">Email</label>
<input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 w-full border rounded px-3 py-2" />
</div>
<div>
<label className="block text-sm">Password</label>
<input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 w-full border rounded px-3 py-2" />
</div>
<button className="w-full py-2 rounded bg-sky-600 text-white">Login</button>
</form>
</div>
</div>
</div>
)
}