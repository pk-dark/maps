import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Landing(){
  return (
    <div className="mx-auto flex min-h-[calc(100vh-150px)] max-w-7xl items-center py-8 md:py-12">
      <div className="grid w-full gap-8 md:grid-cols-2 md:gap-12 items-center">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Water intelligence platform</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">KINARA AI</h1>
          <p className="mt-4 max-w-xl text-muted leading-7">Detect early. Restore smart. Preserve forever. Environmental intelligence for water protection and restoration.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/dashboard" className="px-4 py-2 bg-primary text-surface rounded-md">Launch Dashboard</Link>
            <a className="px-4 py-2 border border-white/5 rounded-md text-muted">Platform Overview</a>
          </div>
        </div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="glass p-4 rounded-md">
          <div className="flex h-64 items-center justify-center rounded-md bg-gradient-to-br from-surface to-card text-muted">Dashboard Preview</div>
        </motion.div>
      </div>
    </div>
  )
}
