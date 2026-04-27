import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, Code, Layers, Sparkles } from 'lucide-react';
import './Home.css';

const useData = (url) => {
  const [data, setData] = useState(null);
  useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const projects = useData('/api/projects');
  const project = projects?.find(p => p.id === parseInt(id));

  if (!projects) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>Loading Project Details...</div>;
  if (!project) return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
      <h2 className="section-title">Project Not Found</h2>
      <Link to="/projects" className="btn-primary" style={{ marginTop: '2rem' }}>Back to Projects</Link>
    </div>
  );

  return (
    <main className="main-content">
      <section className="section">
        <div className="section-inner">
          <Link to="/projects" className="btn-text" style={{ marginBottom: '3rem', color: 'var(--text-muted)' }}>
            <ArrowLeft size={18}/> Back to Portfolio
          </Link>

          <div className="contact-layout" style={{ gridTemplateColumns: '1.2fr 1fr', gap: '5rem', alignItems: 'flex-start' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-tag">{project.featured ? 'Featured Project' : 'Project Detail'}</span>
              <h1 className="section-title" style={{ marginBottom: '2rem' }}>{project.title}</h1>
              
              <div className="project-img-placeholder" style={{ height: '450px', background: `linear-gradient(135deg, hsl(${(project.id * 73) % 360}, 50%, 15%), hsl(${(project.id * 73 + 40) % 360}, 50%, 5%))`, borderRadius: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '150px', marginBottom: '3rem', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5)' }}>
                {['🚀','📱','🎨','🛒','🤖','📊'][project.id % 6]}
              </div>

              <div className="project-body-detail glass" style={{ padding: '3rem', borderRadius: '24px' }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Sparkles size={24} color="var(--accent)"/> Overview
                </h3>
                <p className="hero-bio" style={{ textAlign: 'left', margin: '0', maxWidth: 'none', fontSize: '1.15rem' }}>
                  {project.description}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ position: 'sticky', top: '120px' }}
            >
              <div className="glass" style={{ padding: '3rem', borderRadius: '32px', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Code size={20} color="var(--accent)"/> Technologies
                </h4>
                <div className="project-tags" style={{ marginBottom: '3rem' }}>
                  {project.tech_stack?.map(t => (
                    <span key={t} className="tag" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>{t}</span>
                  ))}
                </div>

                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Layers size={20} color="var(--accent)"/> Project Links
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {project.live_url && (
                     <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-primary glow-hover" style={{ width: '100%', justifyContent: 'center' }}>
                       View Live Demo <ExternalLink size={18}/>
                     </a>
                   )}
                   {project.github_url && (
                     <a href={project.github_url} target="_blank" rel="noreferrer" className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                       Source Code <Github size={18}/>
                     </a>
                   )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-dim">
        <div className="section-inner" style={{ textAlign: 'center' }}>
           <h2 className="section-title">Interested in this project?</h2>
           <p className="hero-bio" style={{ marginBottom: '3rem' }}>
             I'm available to discuss the technical details or how a similar solution could benefit your business.
           </p>
           <Link to="/contact" className="btn-primary">Let's Talk</Link>
        </div>
      </section>
    </main>
  );
}
