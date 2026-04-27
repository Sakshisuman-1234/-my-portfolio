import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const useData = (url) => {
  const [data, setData] = useState(null);
  React.useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

export default function ProjectsPage() {
  const projects = useData('/api/projects');
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'featured', ...new Set(projects?.flatMap(p => p.tech_stack) || [])].slice(0, 10);

  const filteredProjects = projects?.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'featured') return p.featured;
    return p.tech_stack?.includes(filter);
  });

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
            <span className="section-tag">Portfolio</span>
            <h1 className="section-title">Crafting Digital Solutions</h1>
            <p className="hero-bio">A collection of projects where I've blended design thinking with robust engineering to solve real-world problems.</p>
          </motion.div>

          <div className="projects-top" style={{ justifyContent: 'center', marginBottom: '5rem' }}>
            <div className="filter-tabs glass" style={{ overflowX: 'auto', maxWidth: '100%', padding: '10px' }}>
              {categories.map(f => (
                <button 
                  key={f} 
                  className={`filter-tab ${filter===f?'active':''}`} 
                  onClick={() => setFilter(f)}
                  style={{ textTransform: 'capitalize', whiteSpace: 'nowrap' }}
                >
                  {f}
                  {filter === f && <motion.div className="tab-bg" layoutId="tabBg" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />}
                </button>
              ))}
            </div>
          </div>

          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects?.map((p, i) => (
                <motion.article 
                  key={p.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="project-card"
                >
                  <Link to={`/projects/${p.id}`} className="project-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="project-img-wrap" style={{ height: '260px' }}>
                      <div className="project-img-placeholder" style={{ background: `linear-gradient(135deg, hsl(${(p.id * 73) % 360}, 50%, 15%), hsl(${(p.id * 73 + 40) % 360}, 50%, 5%))` }}>
                         <motion.div 
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          style={{ fontSize: 90 }}
                         >
                           {['🚀','📱','🎨','🛒','🤖','📊'][p.id % 6]}
                         </motion.div>
                      </div>
                      <div className="project-overlay glass" onClick={(e) => e.preventDefault()}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          {p.live_url && (
                            <a href={p.live_url} target="_blank" rel="noreferrer" className="overlay-text" style={{ background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              Live <ExternalLink size={14}/>
                            </a>
                          )}
                          {p.github_url && (
                            <a href={p.github_url} target="_blank" rel="noreferrer" className="overlay-text" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              Code <Github size={14}/>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="project-body">
                      <div className="project-top" style={{ marginBottom: '1rem' }}>
                        <h3 className="project-title">{p.title}</h3>
                        <ArrowUpRight size={20} className="project-arrow" />
                      </div>
                      <p className="project-desc">{p.description}</p>
                      <div className="project-tags">
                        {p.tech_stack?.map(t => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects?.length === 0 && (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
              <Search size={48} style={{ marginBottom: '1rem', opacity: 0.3 }}/>
              <p>No projects found matching this filter.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

