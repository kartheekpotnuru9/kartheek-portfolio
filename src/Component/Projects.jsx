import React, { useState } from 'react'
import { FaGithub, FaHandPaper } from 'react-icons/fa'
import { FiArrowRight, FiFileText, FiShare2, FiVolume2 } from 'react-icons/fi'
import { projects } from '../data'

function ProjectVisual({project}) {
  return <div className={'project-visual '+project.type} aria-label={project.type==='aura'?'Illustration of document embeddings and graph-based semantic comparison':'Illustration of the sign gesture to text and speech recognition pipeline'} role="img">
    <div className="visual-top"><span>{project.type==='aura'?'AURA':'GESTURE RECOGNITION'}</span><span className="visual-dot"/></div>
    {project.type==='aura'?<div className="flow-diagram">
      <div className="doc-pair"><div className="visual-node"><FiFileText/><span>Paper A</span></div><div className="visual-node"><FiFileText/><span>Paper B</span></div></div>
      <div className="diagram-connector"><FiArrowRight/></div>
      <div className="visual-node graph-node"><FiShare2/><span>Embeddings<br/>+ GNN</span></div>
      <div className="diagram-connector"><FiArrowRight/></div>
      <div className="visual-node result-node"><strong>88%</strong><span>Detection<br/>accuracy</span></div>
    </div>:<div className="flow-diagram">
      <div className="camera-frame"><div className="corner tl"/><div className="corner tr"/><div className="corner bl"/><div className="corner br"/><FaHandPaper/><span>Gesture input</span></div>
      <div className="diagram-connector"><FiArrowRight/></div>
      <div className="visual-node graph-node"><strong>CNN</strong><span>Classifier</span></div>
      <div className="diagram-connector"><FiArrowRight/></div>
      <div className="visual-node result-node"><FiVolume2/><span>Text & speech</span></div>
    </div>}
    <div className="visual-bottom"><span>Project workflow illustration</span><strong>{project.accuracy} accuracy</strong></div>
  </div>
}

export default function Projects() {
  const [category, setCategory] = useState('All')
  const filtered = projects.filter(p=>category==='All'||p.category===category)
  return <section id="Projects" className="section container">
    <div className="section-title"><h2>Featured <span>Projects</span></h2><p>Selected AI and machine learning systems I have built.</p></div>
    <div className="filters" aria-label="Filter projects">{['All','NLP','Computer Vision'].map(filter=><button type="button" key={filter} aria-pressed={filter===category} onClick={()=>setCategory(filter)}>{filter}</button>)}</div>
    <div className="project-list">
      {filtered.map(project=><article className="project-card" key={project.name}>
        <ProjectVisual project={project}/>
        <div className="project-info">
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul>
          <div className="tags">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
          <a className="button secondary" href={project.github} target="_blank" rel="noreferrer"><FaGithub/> View on GitHub <FiArrowRight/></a>
        </div>
      </article>)}
    </div>
  </section>
}
