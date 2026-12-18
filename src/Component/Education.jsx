import React from 'react'
import { FaGraduationCap } from 'react-icons/fa'
import { FiCalendar, FiMapPin } from 'react-icons/fi'

export default function Education() {
  return <section id="Education" className="section-band"><div className="section container">
    <div className="section-title"><h2>My <span>Education</span></h2></div>
    <article className="education-card">
      <div className="education-icon"><FaGraduationCap aria-hidden="true"/></div>
      <div className="education-info">
        <p className="period"><FiCalendar/> 2022 – 2026</p>
        <h3>Bachelor of Technology</h3>
        <p className="organization">Computer Science & Engineering — Artificial Intelligence & Machine Learning</p>
        <p>GMR Institute of Technology</p>
        <p className="location"><FiMapPin/> Rajam, Andhra Pradesh</p>
      </div>
      <div className="cgpa"><strong>8.27</strong><span>CGPA</span></div>
    </article>
  </div></section>
}
