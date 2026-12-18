import React from 'react'
import { FiArrowDownRight, FiArrowRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { profile } from '../data'

export function SocialLinks() {
  return <div className="social-links">
    {[[FaGithub, 'GitHub', profile.github], [FaLinkedin,'LinkedIn',profile.linkedin], [SiLeetcode,'LeetCode',profile.leetcode]].map(([Icon,label,url])=><a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon aria-hidden="true"/><span>{label}</span></a>)}
  </div>
}

export default function Banner() {
  return <section id="home" className="hero container">
    <div className="hero-content">
      <p className="eyebrow"><span className="status-dot"/> B.Tech CSE (AI & ML) · 2026 Graduate</p>
      <h1>Hi, I’m <span>Kartheek<br className="desktop-break"/> Potnuru.</span></h1>
      <p className="hero-role">{profile.role} <span className="role-divider">/</span> AI & ML Enthusiast</p>
      <p className="hero-description">I build software and intelligent systems. I enjoy learning how technology works under the hood, from solving algorithmic problems to building AI models and full-stack applications.</p>
      <div className="actions">
        <a className="button primary" href={profile.resume} download><FiDownload/> Download Resume</a>
        <a className="button secondary" href="#Projects">Explore Projects <FiArrowRight/></a>
      </div>
      <SocialLinks/>
    </div>
    <div className="portrait-area">
      <div className="portrait-orbit orbit-outer" aria-hidden="true"/>
      <div className="portrait-orbit orbit-inner" aria-hidden="true"/>
      <div className="portrait">{profile.photo?<img src={profile.photo} alt={profile.name}/>:<span className="monogram" aria-label={profile.name}>{profile.initials}<span>.</span></span>}</div>
      <div className="portrait-caption"><FiMapPin/> {profile.location}</div>
      <div className="portrait-line" aria-hidden="true"><FiArrowDownRight/></div>
    </div>
    <div className="stats">
      <div><strong>300<span>+</span></strong><span>LeetCode problems solved</span></div>
      <div><strong>2</strong><span>Technical internships</span></div>
      <div><strong>8.27</strong><span>B.Tech CGPA</span></div>
    </div>
  </section>
}
