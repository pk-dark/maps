import React from 'react'
import { motion } from 'framer-motion'

type Props = {
  title: string
  value: number | string
  delta?: string
  accent?: string
}

export default function KpiCard({ title, value, delta, accent }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass gradient-border p-4 rounded-md w-full"
    >
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted">{title}</div>
        <div className="text-xs text-muted">{delta}</div>
      </div>
      <div className="mt-3 flex items-end gap-2">
        <div className="text-2xl font-semibold">{value}</div>
        {accent && <div className="text-sm text-muted">{accent}</div>}
      </div>
    </motion.div>
  )
}
