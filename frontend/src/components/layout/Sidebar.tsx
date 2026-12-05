import { Activity, BarChart3, Bell, Bot, FileText, Home, Map, ShieldAlert, Settings, Sprout, Waves } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/explorer', icon: Map, label: 'Waterbody Explorer' },
  { to: '/encroachment', icon: ShieldAlert, label: 'Encroachment Detection' },
  { to: '/restoration', icon: Sprout, label: 'Restoration Intelligence' },
  { to: '/copilot', icon: Bot, label: 'AI Copilot' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return <aside className="hidden min-h-screen w-[238px] shrink-0 border-r border-slate-800/80 bg-[#050b17] p-3 lg:flex lg:flex-col">
    <div className="mb-5 flex items-center gap-3 px-3 pt-2">
      <div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"><Waves size={23} /></div>
      <div><div className="text-2xl font-extrabold tracking-wide text-slate-100">KINARA AI</div><p className="text-[10px] text-slate-300">Detect Early. Restore Smart. Preserve Forever.</p></div>
    </div>
    <nav className="space-y-1">{items.map(({ to, icon: Icon, label }) => <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-4 rounded-md px-4 py-3 text-sm transition ${isActive ? 'border-l-2 border-cyan-300 bg-cyan-500/10 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,.08)]' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'}`}><Icon size={18} strokeWidth={1.6}/><span>{label}</span>{label === 'Settings' ? null : label === 'AI Copilot' ? null : null}</NavLink>)}</nav>
    <NavLink to="/encroachment" className="mt-1 flex items-center gap-4 rounded-md px-4 py-3 text-sm text-slate-300 hover:bg-slate-800/60"><Bell size={18} strokeWidth={1.6}/><span>Alerts</span><span className="ml-auto rounded-full bg-violet-600 px-2 py-0.5 text-xs text-white">12</span></NavLink>
    <div className="mt-auto rounded-lg border border-blue-500/25 bg-gradient-to-b from-blue-500/10 to-violet-600/10 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100"><Bot size={18} className="text-cyan-300"/> KINARA Copilot</div>
      <p className="ml-6 text-xs text-slate-400">AI Assistant</p>
      <div className="my-5 grid h-20 place-items-center text-cyan-300"><Activity size={46} /></div>
      <div className="rounded-md bg-violet-950/60 p-3 text-xs text-slate-200">How can I help you today?</div>
    </div>
  </aside>
}
