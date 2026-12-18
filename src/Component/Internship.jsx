import React from 'react'
import { FaAws, FaPython } from 'react-icons/fa'
import { FiCalendar, FiMapPin } from 'react-icons/fi'
import { internships } from '../data'
export default function Internship() {
  return <section className="section-band" id="internship">
    <div className="container section">
      <div className="section-title"><h2>My <span>Internships</span></h2><p>Hands-on experience in cloud and software development.</p></div>
      <div className="experience-list">
      {internships.map(item => {
        const Icon = item.type==='cloud' ? FaAws : FaPython
        return <article key={item.role} className="experience-card">
          <div className="experience-visual"><Icon aria-hidden="true"/><span>{item.type==='cloud'?'Cloud Computing':'Full-Stack Development'}</span></div>
          <div className="experience-details">
            <div className="period"><FiCalendar/> {item.period}</div>
            <h3>{item.role}</h3><p className="organization">{item.organization}</p>
            <p className="location"><FiMapPin/> {item.location}</p>
            <ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul>
          </div>
        </article>
      })}
      </div>
    </div>
  </section>
}
