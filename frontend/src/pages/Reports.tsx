import React, { useState } from 'react'

export default function Reports(){
  const [status, setStatus] = useState('')
  const downloadReport = () => {
    const report = `KINARA AI Waterbody Status Report\nGenerated: ${new Date().toLocaleString()}\n\nSummary\n- 1,284 monitored waterbodies\n- 824 healthy lakes\n- 12 active AI alerts\n`
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([report], { type: 'text/plain' }))
    link.download = 'kinara-waterbody-report.txt'
    link.click()
    URL.revokeObjectURL(link.href)
    setStatus('Report downloaded.')
  }
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Reports</h2>
      <div className="glass p-4 rounded-md">
        <p className="text-muted">Generate a current summary from the local monitoring dataset.</p>
        <button onClick={downloadReport} className="mt-4 rounded-md bg-primary px-4 py-2 text-surface">Download mock report</button>
        {status && <p role="status" className="mt-3 text-sm text-accent">{status}</p>}
      </div>
    </div>
  )
}
