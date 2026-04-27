import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Zap, Code, Database, Layout, Smartphone, Shield, Globe, Cpu } from 'lucide-react';
import './Home.css';

const useData = (url) => {
  const [data, setData] = React.useState(null);
  React.useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

const getIcon = (cat) => {
  switch (cat) {
    case 'Frontend': return <Layout size={24} className="cat-icon" />;
    case 'Backend': return <Database size={24} className="cat-icon" />;
    case 'Database': return <Database size={24} className="cat-icon" />;
    case 'Mobile': return <Smartphone size={24} className="cat-icon" />;
    case 'DevOps': return <Shield size={24} className="cat-icon" />;
    case 'Design': return <Globe size={24} className="cat-icon" />;
    default: return <Cpu size={24} className="cat-icon" />;
  }
};

export default function SkillsPage() {
  const skills = useData('/api/skills');
  const categories = [...new Set(skills?.map(s => s.category) || [])];

  return (
    <main className="main-content">
      <section className="section">
        <div className="section-inner">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '6rem' }}
          >
            <span className="section-tag">Expertise</span>
            <h1 className="section-title">Skills & Technologies</h1>
            <p className="hero-bio">My technical toolkit is a mix of time-tested languages and cutting-edge frameworks, enabling me to build robust, scalable solutions.</p>
          </motion.div>

          <div className="skills-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '3rem' }}>
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat} 
                className="skills-group glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                  <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--accent)' }}>
                    {getIcon(cat)}
                  </div>
                  <h3 className="skills-cat" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{cat}</h3>
                </div>
                
                <div className="skills-list">
                  {skills?.filter(s => s.category === cat).map(s => (
                    <div key={s.id} className="skill-item" style={{ marginBottom: '2.5rem' }}>
                      <div className="skill-row" style={{ marginBottom: '0.75rem' }}>
                        <span className="skill-name" style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</span>
                        <span className="skill-pct" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}>{s.level}%</span>
                      </div>
                      <div className="skill-bar" style={{ height: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', overflow: 'hidden' }}>
                        <motion.div 
                          className="skill-fill" 
                          style={{ height: '100%', background: 'var(--accent-gradient)' }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dim">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Ready to Build Something Great?</h2>
          <p className="hero-bio" style={{ marginBottom: '3rem' }}>
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          <Link to="/contact" className="btn-primary glow-hover">
            Start a Conversation <Zap size={18}/>
          </Link>
        </div>
      </section>
    </main>
  );
}

