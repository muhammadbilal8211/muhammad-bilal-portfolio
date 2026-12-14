import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Code2, Sparkles } from 'lucide-react'

const skills = ['React.js', 'Next.js', 'JavaScript', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'AI & Digital Media']

export default function Hero() {
  return <section className="hero section bilal-hero" id="home">
    <div className="hero-grid container bilal-hero-grid">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <div className="availability"><span className="pulse-dot"/> Available for freelance projects</div>
        <p className="hero-intro">Hello, I'm</p>
        <h1>Muhammad <span className="gradient-text">Bilal Khan.</span></h1>
        <div className="role-line">Full Stack Developer <span className="role-cursor">|</span></div>
        <p className="hero-description">I build modern web and mobile applications, from clean frontend experiences to reliable backend systems. I turn ideas into useful digital products.</p>
        <div className="role-pills">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-gradient">View Projects <ArrowUpRight size={17}/></a>
          <a href="#contact" className="btn btn-outline">Contact Me <ArrowUpRight size={17}/></a>
        </div>
        <div className="bilal-quick-contact">
          <a href="mailto:muhbilalkhan078@gmail.com"><Mail size={15}/> muhbilalkhan078@gmail.com</a>
          <a href="tel:+923102408971"><Phone size={15}/> +92 310 2408971</a>
        </div>
        <div className="social-row">
          <a href={import.meta.env.VITE_GITHUB_URL || 'https://github.com'} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href={import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com'} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
          <span className="social-line"/><span className="social-caption">Based in Hyderabad, Pakistan · Available worldwide</span>
        </div>
      </motion.div>
      <motion.div className="bilal-photo-wrap" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .15 }}>
        <div className="bilal-photo-halo"/>
        <div className="bilal-photo-frame"><img src="/bilal-profile.webp" alt="Muhammad Bilal Khan, Full Stack Developer" /></div>
        <div className="bilal-photo-caption"><span className="bilal-code-icon"><Code2 size={20}/></span><div><b>Muhammad Bilal Khan</b><small>FULL STACK DEVELOPER</small></div><Sparkles size={18}/></div>
        <div className="bilal-float-tag tag-react">React Native</div><div className="bilal-float-tag tag-node">Node.js · MongoDB</div>
      </motion.div>
    </div>
    <div className="stats container"><div><strong>Web<span>+</span></strong><small>Frontend development</small></div><div><strong>API<span>+</span></strong><small>Backend development</small></div><div><strong>AI<span>+</span></strong><small>AI & digital media</small></div><div className="stats-note">Thoughtful interfaces.<br/><b>Reliable systems.</b></div></div>
  </section>
}
