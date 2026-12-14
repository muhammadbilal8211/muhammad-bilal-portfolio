import { useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'

const links = [['Home', '#home'], ['About', '#about'], ['Stack', '#stack'], ['Projects', '#projects'], ['Services', '#services'], ['Contact', '#contact']]

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap">
    <nav className="nav container">
      <a href="#home" className="brand"><span className="brand-mark">MB</span><span>Muhammad Bilal Khan<small>FULL STACK DEVELOPER</small></span></a>
      <div className={`nav-links ${open ? 'show' : ''}`}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="mobile-hire" href="#contact">Hire Me <ArrowUpRight size={15}/></a>
      </div>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <a className="btn btn-small btn-gradient desktop-hire" href="#contact">Hire Me <ArrowUpRight size={15}/></a>
        <button className="icon-btn menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </nav>
  </header>
}
