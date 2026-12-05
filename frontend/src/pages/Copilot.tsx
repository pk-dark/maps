import React, { useState } from 'react'

const mockResponses = [
  { id:1, text: 'Summary: 12 lakes at high risk, recommend urgent survey.' },
  { id:2, text: 'Generated report: Restoration plan (mock) ready.' }
]

export default function Copilot(){
  const [messages, setMessages] = useState(mockResponses)
  const [prompt, setPrompt] = useState('')

  const sendMessage = (message = prompt) => {
    const trimmed = message.trim()
    if (!trimmed) return
    setMessages((current) => [...current, { id: Date.now(), text: `You: ${trimmed}` }, { id: Date.now() + 1, text: 'KINARA Copilot: This prototype uses local mock data. I have queued that analysis for the selected waterbodies.' }])
    setPrompt('')
  }
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">AI Copilot</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 glass p-4 rounded-md">
          <div className="h-80 overflow-auto space-y-3">
            {messages.map(m=> <div key={m.id} className="p-3 bg-card rounded-md">{m.text}</div>)}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && sendMessage()} className="flex-1 p-2 rounded-md bg-surface" placeholder="Ask Copilot..." />
            <button onClick={() => sendMessage()} className="px-4 py-2 bg-primary rounded-md">Send</button>
          </div>
        </div>
        <div className="glass p-4 rounded-md">
          <h4 className="text-sm text-muted">Suggested Actions</h4>
          <ul className="mt-3 text-sm text-muted space-y-2">
            {['Summarize lake health', 'Generate a restoration report', 'Show high-risk lakes'].map((action) => <li key={action}><button onClick={() => sendMessage(action)} className="text-left hover:text-primary">{action}</button></li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
