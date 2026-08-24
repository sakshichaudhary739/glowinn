import { Link } from 'react-router-dom'
import { Cloudmark } from './icons.jsx'
import './Footer.css'

const NAV = [['Home', '/'], ['Products', '/products'], ['Our business', '/our-business'], ['Clients', '/clients'], ['About', '/about']]
export default function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer__top"><div className="footer__brand"><Link to="/"><Cloudmark /> <span>Glowinn</span></Link><p>Made for Modern Elegance.</p></div><div className="footer__links"><div><p className="footer__label">Explore</p>{NAV.map(([label, path]) => <Link to={path} key={label}>{label}</Link>)}</div><div><p className="footer__label">More</p><Link to="/register">Register</Link><Link to="/about">Privacy</Link><Link to="/about">Contact</Link></div><div><p className="footer__label">Follow</p><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a></div></div></div><div className="footer__bottom"><span>© 2026 Glowinn. All rights reserved.</span><span>Made with intention.</span></div></div></footer>
}
