import React from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, ChevronRight, Building2, Sparkles } from 'lucide-react';
import './Home.css';

const useData = (url) => {
  const [data, setData] = React.useState(null);
  React.useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

export default function ExperiencePage() {
  const experience = useData('/api/experience');

  return (
    <main className="main-content">
      <section className="section">
        <div className="section-inner">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '8rem' }}
          >
            <span className="section-tag">Journey</span>
            <h1 className="section-title">Experience & Education</h1>
            <p className="hero-bio">My professional evolution is marked by a series of challenges that have refined my skills and deepened my understanding of the digital landscape.</p>
          </motion.div>

          <div className="timeline" style={{ paddingLeft: '0', maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
            {/* Center Line for desktop */}
            <div className="desktop-only" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom, transparent, var(--border) 10%, var(--border) 90%, transparent)', transform: 'translateX(-50%)' }} />

            {experience?.map((e, i) => (
              <motion.div 
                key={e.id} 
                className="timeline-item"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                style={{ 
                  display: 'flex', 
                  justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end',
                  width: '100%',
                  marginBottom: '6rem',
                  position: 'relative'
                }}
              >
                {/* Dot in the middle */}
                <div className="desktop-only" style={{ 
                  position: 'absolute', 
                  left: '50%', 
                  top: '2.5rem', 
                  width: '16px', 
                  height: '16px', 
                  background: 'var(--accent)', 
                  border: '4px solid var(--bg-dark)', 
                  borderRadius: '50%', 
                  transform: 'translateX(-50%)',
                  zIndex: 10,
                  boxShadow: '0 0 15px var(--accent-glow)'
                }} />

                <div className="timeline-body glass" style={{ 
                  width: 'calc(50% - 3rem)', 
                  padding: '3rem', 
                  borderRadius: 'var(--radius-lg)',
                  position: 'relative',
                  border: '1px solid var(--border)',
                  transition: 'all 0.4s ease'
                }}>
                  <div style={{ position: 'absolute', top: '1.5rem', [i % 2 === 0 ? 'right' : 'left']: '-3.5rem', padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--accent)' }} className="desktop-only">
                    <Briefcase size={20}/>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                     <span className="text-gradient" style={{ fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                       {e.start_date} — {e.current ? 'Present' : e.end_date}
                     </span>
                     {e.current && <span className="badge-live" style={{ fontSize: '0.65rem' }}>Active</span>}
                  </div>
                  
                  <h3 className="timeline-role" style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{e.role}</h3>
                  
                  <div className="timeline-meta" style={{ marginBottom: '1.5rem', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <Building2 size={18} color="var(--accent)" />
                    <span style={{ fontWeight: 700 }}>{e.company}</span>
                  </div>

                  <p className="timeline-desc" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>{e.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dim">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '20px', marginBottom: '2rem' }}>
            <Sparkles size={32} color="var(--accent)"/>
          </div>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Open to New Challenges</h2>
          <p className="hero-bio" style={{ marginBottom: '0' }}>
            Whether it's a permanent role or a project-based collaboration, I'm always looking for 
            opportunities to apply my expertise and learn from talented teams.
          </p>
        </div>
      </section>
    </main>
  );
}

