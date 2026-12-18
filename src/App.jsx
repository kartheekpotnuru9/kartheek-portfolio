import React from 'react'
import Nav from './Component/Nav'
import Banner from './Component/Banner'
import Skills from './Component/Skills'
import Internship from './Component/Internship'
import Projects from './Component/Projects'
import Education from './Component/Education'
import Achievements from './Component/Achievements'
import Footer from './Component/Footer'

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav />
    <main id="main">
      <Banner />
      <Skills />
      <Internship />
      <Projects />
      <Education />
      <Achievements />
    </main>
    <Footer />
  </>
}
