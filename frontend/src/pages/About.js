import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, Twitter, Download, ExternalLink, Award } from 'lucide-react';
import './Home.css';

const useData = (url) => {
  const [data, setData] = React.useState(null);
  React.useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

export default function About() {
  const profile = useData('/api/profile');

  return (
    <main className="main-content">
      <section className="section">
        <div className="section-inner">
          <div className="contact-layout" style={{ gridTemplateColumns: '1fr 1.2fr', alignItems: 'center' }}>
            <motion.div 
              className="about-image-side"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'var(--accent-glow)', filter: 'blur(60px)', borderRadius: '50%', zIndex: 0 }} />
                
                <motion.div 
                  className="animate-float"
                  style={{ width: '240px', height: '240px', background: 'var(--accent-gradient)', borderRadius: '32px', margin: '0 auto 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '100px', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px -10px var(--accent-glow)' }}
                >
                  👨‍💻
                </motion.div>
                
                <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.75rem', position: 'relative', zIndex: 1 }}>{profile?.name || 'Alex Morgan'}</h1>
                <p className="text-gradient" style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>{profile?.title || 'Full Stack Developer'}</p>
                
                <div className="hero-social" style={{ justifyContent: 'center', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
                  {profile?.github && <a href={profile.github} target="_blank" rel="noreferrer" className="social-link"><Github size={24}/></a>}
                  {profile?.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link"><Linkedin size={24}/></a>}
                  {profile?.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" className="social-link"><Twitter size={24}/></a>}
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="about-content-side"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-tag">About Me</span>
              <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>Passion Meets Purpose</h2>
              
              <div className="hero-bio" style={{ margin: '0 0 2.5rem', textAlign: 'left', maxWidth: 'none', color: 'var(--text-primary)', fontSize: '1.15rem', fontWeight: 500 }}>
                {profile?.bio || "I'm a digital craftsman dedicated to building products that combine seamless functionality with aesthetic excellence. My approach is rooted in the belief that great design is invisible—it just works."}
              </div>

              <div className="about-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div className="stat-box">
                  <h4 style={{ color: 'var(--accent)', fontSize: '2rem', fontWeight: 800 }}>5+</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase' }}>Years Experience</p>
                </div>
                <div className="stat-box">
                  <h4 style={{ color: 'var(--accent)', fontSize: '2rem', fontWeight: 800 }}>50+</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase' }}>Projects Completed</p>
                </div>
              </div>
              
              <div className="contact-details" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
                <div className="contact-card glass" style={{ padding: '1.25rem' }}>
                  <Mail size={22} color="var(--accent)" />
                  <div>
                    <span className="contact-label">Direct Email</span>
                    <span className="contact-val">{profile?.email || 'alex@morgan.dev'}</span>
                  </div>
                </div>
                <div className="contact-card glass" style={{ padding: '1.25rem' }}>
                  <MapPin size={22} color="var(--accent)" />
                  <div>
                    <span className="contact-label">Based In</span>
                    <span className="contact-val">{profile?.location || 'San Francisco, CA'}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-primary glow-hover">
                  <Download size={20}/> Download Resume
                </a>
                <Link to="/contact" className="btn-outline">
                  Get in Touch <ExternalLink size={18}/>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-dim">
        <div className="section-inner" style={{ textAlign: 'center' }}>
           <Award size={48} color="var(--accent)" style={{ margin: '0 auto 2rem', opacity: 0.5 }}/>
           <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Continuous Growth</h2>
           <p className="hero-bio" style={{ margin: '0 auto' }}>
             I believe that the best engineers are lifelong students. I'm constantly exploring new technologies 
             and methodologies to stay at the forefront of digital innovation.
           </p>
        </div>
      </section>
    </main>
  );
}

