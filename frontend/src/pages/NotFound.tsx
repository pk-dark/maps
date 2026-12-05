import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="max-w-3xl mx-auto py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4 text-muted">Page not found. Return to the <Link to="/dashboard" className="text-primary">Dashboard</Link>.</p>
    </div>
  )
}
