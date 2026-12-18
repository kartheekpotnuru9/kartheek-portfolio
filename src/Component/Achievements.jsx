import React from 'react'
import { FiAward, FiArrowUpRight, FiCheckCircle } from 'react-icons/fi'
import { certificates, profile } from '../data'
export default function Achievements(){
  return <section id="Achievements" className="section container">
    <div className="section-title"><h2>Certifications & <span>Achievements</span></h2><p>Continuous learning and problem-solving milestones.</p></div>
    <div className="certificate-grid">
      {certificates.map(cert=><article key={cert.title} className="certificate-card">
        <FiAward className="certificate-icon" aria-hidden="true"/>
        <div><h3>{cert.title}</h3><p>{cert.issuer}</p><span className="period">{cert.date}</span></div>
        <a href={cert.url} target="_blank" rel="noreferrer" className="certificate-link" aria-label={'View '+cert.title+' certificate'}>View credential <FiArrowUpRight/></a>
      </article>)}
    </div>
    <div className="achievement-list">
      <div><FiCheckCircle/><p><a href={profile.leetcode} target="_blank" rel="noreferrer"><strong>300+ problems solved</strong></a><br/>Algorithmic, data structure and logic problems on LeetCode.</p></div>
      <div><FiCheckCircle/><p><strong>Model accuracy milestones</strong><br/>88% detection accuracy in AURA and 91% classification accuracy in sign language recognition.</p></div>
      <div><FiCheckCircle/><p><strong>Two technical internships</strong><br/>Completed AWS cloud and Python full-stack development internships.</p></div>
    </div>
  </section>
}
