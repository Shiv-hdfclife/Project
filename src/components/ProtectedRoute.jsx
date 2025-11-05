import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'


export default function ProtectedRoute({ children }) {
const isLoggedIn = useSelector(s => s.auth.isLoggedIn)
if (!isLoggedIn) return <Navigate to="/login" replace />
return children
}