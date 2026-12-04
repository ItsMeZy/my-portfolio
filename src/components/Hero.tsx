import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile, projects } from '../portfolio'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="intro-title">
      <div className="container hero-inner">
        <div className="hero-title">
          <p className="eyebrow hero-role">Software engineer</p>
          <h1 id="intro-title">Zyril Errol <span>Gatchalian.</span></h1>
        </div>
        <div className="hero-intro">
          <p className="hero-lead">I build point-of-sale software for retail and hospitality.</p>
          <p className="hero-context">Since 2019, I’ve worked across React interfaces, .NET services and databases at Zucchetti in Switzerland.</p>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" /> Based in Como, Italy</p>
          <div className="hero-actions">
            {projects.length > 0 && <a href="#projects" className="button button-primary">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>}
            <a href={profile.linkedin} className="button button-secondary">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
