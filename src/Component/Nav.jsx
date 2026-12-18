import React, { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { profile } from '../data'

const links = [['Skills','Skills'], ['Internships','internship'], ['Projects','Projects'], ['Education','Education'], ['Achievements','Achievements'], ['Contact','Contact']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const items = ['home', ...links.map(([, id]) => id)].map(id => document.getElementById(id)).filter(Boolean)
    function update() {
      const current = items.filter(item => item.getBoundingClientRect().top <= Math.min(180, window.innerHeight * .3)).at(-1)
      setActive(current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('resize', update)
    return () => {window.removeEventListener('scroll',update); window.removeEventListener('resize',update)}
  }, [])
  useEffect(() => {
    const close = e => { if (e.key === 'Escape' || window.innerWidth > 1000) setOpen(false) }
    window.addEventListener('keydown', close)
    window.addEventListener('resize', close)
    return () => {window.removeEventListener('keydown',close); window.removeEventListener('resize',close)}
  }, [])
  return <header className="site-header">
    <nav className="container nav" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">KP<span>.</span></span><span>{profile.name}</span></a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" aria-label={open?'Close menu':'Open menu'} onClick={() => setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
      <div id="navigation-links" className={'nav-links' + (open?' is-open':'')}>
        {links.map(([label,id]) => <a key={id} className={active===id?'active':''} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)} href={'#'+id}>{label}</a>)}
      </div>
    </nav>
  </header>
}
