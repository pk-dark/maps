import React from 'react'

export default function Footer() {
  return (
    <footer className="hidden px-6 py-4 text-sm text-muted border-t border-white/5 bg-surface">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>© {new Date().getFullYear()} KINARA AI</div>
        <div className="flex items-center gap-4">
          <a className="text-muted" href="#">Docs</a>
          <a className="text-muted" href="#">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
