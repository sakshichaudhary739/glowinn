import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Cloudmark, MenuIcon } from './icons.jsx'
import './Navbar.css'

const LINKS = [['Home', '/'], ['Products', '/products'], ['Our business', '/our-business'], ['Clients', '/clients'], ['About', '/about']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  const closeMenu = () => setOpen(false)
  const navClass = ({ isActive }) => isActive ? 'is-active' : ''
  return <header className="nav">
    <div className="nav__inner shell">
      <Link className="nav__brand" to="/"><Cloudmark /><span>Glowinn</span></Link>
      <nav className="nav__rail" aria-label="Primary">
        {LINKS.map(([label, path]) => <NavLink key={label} to={path} end={path === '/'} className={navClass}>{label}</NavLink>)}
      </nav>
      <div className="nav__actions"><Link className="nav__register" to="/register">Register</Link><Link className="btn btn--ink" to="/products">Buy Now</Link></div>
      <button className="nav__toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}><MenuIcon open={open} /></button>
    </div>
    {open && <div className="nav__sheet">
      {LINKS.map(([label, path]) => <NavLink key={label} to={path} end={path === '/'} className={navClass} onClick={closeMenu}>{label}</NavLink>)}
      <Link to="/register" onClick={closeMenu}>Register</Link>
      <Link className="btn btn--pearl" to="/products" onClick={closeMenu}>Buy Now</Link>
    </div>}
  </header>
}
