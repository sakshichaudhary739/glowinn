import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import './Home.css'

export default function Home() {
  useEffect(() => { document.title = 'Glowinn — Made for Modern Elegance' }, [])
  return <div className="home"><Hero /></div>
}
