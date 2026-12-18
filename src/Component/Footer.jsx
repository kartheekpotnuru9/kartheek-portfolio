import React from 'react'
import { FiMail, FiMapPin, FiArrowUp, FiSend } from 'react-icons/fi'
import { profile } from '../data'
import { SocialLinks } from './Banner'

export default function Footer() {
  function sendEmail(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = 'Portfolio inquiry from '+form.get('name')
    const body = 'From: '+form.get('name')+'\nEmail: '+form.get('email')+'\n\n'+form.get('message')
    window.location.href = 'mailto:'+profile.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
  return <footer id="Contact" className="section-band">
    <div className="section container contact">
      <div className="contact-info">
        <h2>Let’s <span>connect.</span></h2>
        <p>I’m interested in software development, Python and AI/ML opportunities. Feel free to reach out.</p>
        <a href={'mailto:'+profile.email} className="contact-link"><FiMail/><span>{profile.email}</span></a>
        <div className="contact-link"><FiMapPin/><span>{profile.location}</span></div>
        <SocialLinks/>
      </div>
      <form className="contact-form" onSubmit={sendEmail}>
        <h3>Send me a message</h3>
        <label>Your name<input name="name" placeholder="Full name" required autoComplete="name"/></label>
        <label>Your email<input type="email" name="email" placeholder="you@example.com" required autoComplete="email"/></label>
        <label>Message<textarea name="message" placeholder="How can I help?" required rows="4"/></label>
        <button type="submit" className="button primary"><FiSend/> Open email draft</button>
        <p className="form-note">Opens your default email app with your message filled in.</p>
      </form>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top <FiArrowUp/></a></div>
  </footer>
}
