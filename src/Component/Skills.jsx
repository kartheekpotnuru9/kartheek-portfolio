import React from 'react'
import { FaJava, FaAws, FaDatabase, FaBrain, FaCodeBranch, FaCss3Alt } from 'react-icons/fa'
import { SiPython, SiC, SiMysql, SiNeo4J, SiHtml5, SiJavascript, SiGit, SiPytorch, SiTensorflow, SiOpencv, SiNumpy, SiPandas, SiScikitlearn } from 'react-icons/si'

const groups = [
  {title:'Programming & Web', items:[[SiPython,'Python','#ffd343'],[FaJava,'Java','#f89820'],[SiC,'C','#91a8f5'],[FaDatabase,'SQL','#8dd1f4'],[SiHtml5,'HTML','#f07852'],[FaCss3Alt,'CSS','#65a9ff'],[SiJavascript,'JavaScript','#f4dc5f']]},
  {title:'Databases, Cloud & Tools', items:[[SiMysql,'MySQL','#60b1ce'],[SiNeo4J,'Neo4j','#77ccf4'],[FaAws,'AWS','#ffab40'],[SiGit,'Git','#fa8265']]},
  {title:'Frameworks & Libraries', items:[[SiPytorch,'PyTorch','#f26b53'],[SiTensorflow,'TensorFlow / Keras','#ffad42'],[SiOpencv,'OpenCV','#94a5ff'],[SiPandas,'Pandas','#c1b2fa'],[SiNumpy,'NumPy','#69b7ed'],[SiScikitlearn,'Scikit-learn','#ffa15c']]},
]
export default function Skills() {
  return <section id="Skills" className="section container">
    <div className="section-title"><h2>My <span>Skills</span></h2><p>Technologies and concepts I work with.</p></div>
    {groups.map(group=><div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-grid">
      {group.items.map(([Icon,name,color])=><div className="skill-card" key={name}><Icon aria-hidden="true" style={{color}}/><span>{name}</span></div>)}
    </div></div>)}
    <div className="expertise-grid">
      <article className="expertise"><FaBrain aria-hidden="true"/><div><h3>AI & Machine Learning</h3><p>Deep Learning · NLP · Generative AI · GNN · CNN</p></div></article>
      <article className="expertise"><FaCodeBranch aria-hidden="true"/><div><h3>Core Computer Science</h3><p>Data Structures & Algorithms · OOP · Problem Solving</p></div></article>
    </div>
  </section>
}
