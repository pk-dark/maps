import React from 'react'
import EChart from '../components/charts/EChart'

const sample = {
  xAxis: { type: 'category', data: ['Jan','Feb','Mar','Apr','May','Jun'] },
  yAxis: { type: 'value' },
  series: [{ data: [120, 200, 150, 80, 70, 110], type: 'bar', smooth: true }]
}

export default function Analytics(){
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Analytics</h2>
      <div className="glass p-4 rounded-md"><EChart option={sample} style={{height:360}}/></div>
    </div>
  )
}
