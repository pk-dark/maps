import { useState } from 'react'
import { Bell, ChevronDown, Command, Menu, Search, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const mobileLinks = [
  ['Dashboard', '/dashboard'], ['Explorer', '/explorer'], ['Encroachment', '/encroachment'],
  ['Restoration', '/restoration'], ['Copilot', '/copilot'], ['Analytics', '/analytics'],
  ['Reports', '/reports'], ['Settings', '/settings'],
]

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return <header className="relative z-20 flex h-[87px] items-center justify-between border-b border-slate-800/80 bg-[#050b17] px-5 md:px-8">
    <div className="flex flex-1 items-center gap-2"><button onClick={() => setMenuOpen(open => !open)} aria-label="Open navigation" aria-expanded={menuOpen} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-slate-700 text-slate-200 lg:hidden">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button><div className="flex w-full max-w-xl items-center gap-3 rounded-lg border border-slate-700/70 bg-slate-950/50 px-4 py-3 text-sm text-slate-400"><Search size={17}/><input aria-label="Search" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500" placeholder="Search for lake, location, region..."/><Command size={15}/><span className="text-xs">K</span></div></div>
    <div className="ml-5 hidden items-center gap-5 md:flex"><div className="flex items-center gap-3 border-x border-slate-800 px-5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400"/><div><p className="text-sm font-medium text-slate-100">Live Monitoring</p><p className="text-xs text-slate-500">47 Sites Active</p></div></div><button aria-label="Notifications" className="relative rounded-lg border border-slate-800 p-3 text-slate-200"><Bell size={20}/><span className="absolute -right-2 -top-2 rounded-full bg-violet-600 px-1.5 py-0.5 text-xs">12</span></button><button className="flex items-center gap-3 rounded-lg border border-slate-800 px-3 py-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-orange-200 to-sky-600 text-xs font-bold text-slate-900">AU</span><span className="text-left text-sm"><b className="block font-medium">Admin User</b><small className="text-slate-500">Government</small></span><ChevronDown size={16}/></button></div>
    {menuOpen && <nav className="absolute left-3 right-3 top-[calc(100%+8px)] grid grid-cols-2 gap-1 rounded-xl border border-slate-700 bg-[#0a1322] p-2 shadow-2xl lg:hidden">{mobileLinks.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({isActive}) => `rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-cyan-500/15 text-cyan-200' : 'text-slate-300 hover:bg-slate-800'}`}>{label}</NavLink>)}</nav>}
  </header>
}
