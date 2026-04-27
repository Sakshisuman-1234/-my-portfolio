import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, ChevronRight, Download, Zap, Code, Terminal, Cpu, Layout, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const useData = (url) => {
  const [data, setData] = useState(null);
  useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

function Hero({ profile }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge-dot animate-pulse"></span>
          Available for new opportunities
        </motion.div>
        
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Web development is not just about coding; 
          <br />
          <span className="text-gradient">
            It's about creating digital experiences.
          </span>
        </motion.h1>

        <motion.p 
          className="hero-bio"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Let's connect and explore endless possibilities together. Together, we'll make magic happen and elevate your project beyond expectations.
        </motion.p>

        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link to="/projects" className="btn-primary glow-hover">
            Explore Work <ArrowUpRight size={18}/>
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">
            Download Resume <Download size={18}/>
          </a>
        </motion.div>

        <motion.div 
          className="hero-social"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[
            { icon: Github, url: profile?.github },
            { icon: Linkedin, url: profile?.linkedin },
            { icon: Twitter, url: profile?.twitter },
            { icon: Mail, url: `mailto:${profile?.email}` }
          ].filter(s => s.url).map((s, i) => (
            <motion.a 
              key={i} 
              href={s.url} 
              target="_blank" 
              rel="noreferrer" 
              className="social-link"
              whileHover={{ y: -5, color: 'var(--accent)' }}
            >
              <s.icon size={22}/>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutPreview({ profile }) {
  return (
    <section className="section bg-dim">
      <div className="section-inner">
        <div className="contact-layout" style={{ gridTemplateColumns: '1.2fr 1fr', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Passion Meets Purpose</h2>
            <p className="hero-bio" style={{ margin: '0 0 2.5rem', textAlign: 'left', maxWidth: 'none' }}>
              {profile?.bio?.substring(0, 300)}...
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
               <Link to="/about" className="btn-primary">Learn More</Link>
               <Link to="/contact" className="btn-outline">Get in Touch</Link>
            </div>
          </motion.div>
          <motion.div
            className="about-image-side"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass" style={{ padding: '2.5rem', borderRadius: '32px', textAlign: 'center' }}>
               <div style={{ width: '100%', aspectRatio: '1', background: 'var(--accent-gradient)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '120px', marginBottom: '2rem', boxShadow: '0 20px 40px -10px var(--accent-glow)' }}>
                 👨‍💻
               </div>
               <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{profile?.name}</h3>
               <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{profile?.title}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillsPreview({ skills }) {
  if (!skills) return null;
  const topSkills = skills.slice(0, 6);
  
  return (
    <section className="section">
      <div className="section-inner">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">Technical Toolkit</h2>
        </div>
        <div className="skills-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {topSkills.map((s, i) => (
            <motion.div 
              key={s.id} 
              className="skill-item-card glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ padding: '2rem', borderRadius: '20px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{s.name}</span>
                <Zap size={18} color="var(--accent)"/>
              </div>
              <div className="skill-bar" style={{ height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', overflow: 'hidden' }}>
                <motion.div 
                  className="skill-fill" 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ height: '100%', background: 'var(--accent-gradient)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
           <Link to="/skills" className="btn-outline">View All Skills <ChevronRight size={18}/></Link>
        </div>
      </div>
    </section>
  );
}

function Featured({ projects }) {
  const featured = projects?.filter(p => p.featured).slice(0, 3) || [];
  if (featured.length === 0) return null;

  return (
    <section className="section bg-dim">
      <div className="section-inner">
        <div className="section-header">
          <div>
            <span className="section-tag">Portfolio</span>
            <h2 className="section-title">Selected Works</h2>
          </div>
          <Link to="/projects" className="btn-text">View All Projects <ChevronRight size={18}/></Link>
        </div>

        <div className="projects-grid">
          {featured.map((p, i) => (
            <motion.article 
              key={p.id} 
              className="project-card glass glow-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/projects/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="project-img-placeholder" style={{ height: '220px', background: `linear-gradient(135deg, hsl(${(p.id * 73) % 360}, 50%, 15%), hsl(${(p.id * 73 + 40) % 360}, 50%, 5%))`, borderRadius: '16px 16px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px' }}>
                  {['🚀','📱','🎨','🛒','🤖','📊'][p.id % 6]}
                </div>
                <div className="project-body">
                  <div className="project-top">
                     <h3 className="project-title">{p.title}</h3>
                     <ArrowUpRight className="project-arrow" size={20}/>
                  </div>
                  <p className="project-desc">{p.description}</p>
                  <div className="project-tags">
                    {p.tech_stack?.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const profile = useData('/api/profile');
  const projects = useData('/api/projects');
  const skills = useData('/api/skills');

  return (
    <main className="main-content">
      <Hero profile={profile}/>
      <AboutPreview profile={profile}/>
      <Featured projects={projects}/>
      <SkillsPreview skills={skills}/>
      
      <section className="section bg-dim">
        <div className="section-inner" style={{ textAlign: 'center' }}>
           <h2 className="section-title">Let's build something extraordinary.</h2>
           <p className="hero-bio" style={{ marginBottom: '3rem' }}>
             I'm currently available for freelance work and full-time opportunities. 
             If you have a project that needs some creative spark, I'd love to hear from you.
           </p>
           <Link to="/contact" className="btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem' }}>Get Started</Link>
        </div>
      </section>
    </main>
  );
}


