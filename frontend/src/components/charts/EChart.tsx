import React from 'react'
import ReactECharts from 'echarts-for-react'

export default function EChart({ option, style }:{option:any, style?:React.CSSProperties}){
  return <ReactECharts option={option} style={style || {height:300,width:'100%'}}/>
}
