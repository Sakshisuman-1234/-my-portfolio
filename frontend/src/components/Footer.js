import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

export default function Footer({ profile }) {
  return (
    <footer className="footer glass">
      <div className="footer-inner">
        <div className="footer-left">
          <p className="copyright">© {new Date().getFullYear()} {profile?.name || 'Alex Morgan'}</p>
          <p className="footer-tagline">Elevating digital experiences through code.</p>
        </div>
        <div className="footer-social">
          {profile?.github && <a href={profile.github} target="_blank" rel="noreferrer" className="social-link"><Github size={20}/></a>}
          {profile?.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link"><Linkedin size={20}/></a>}
          {profile?.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" className="social-link"><Twitter size={20}/></a>}
        </div>
      </div>
    </footer>
  );
}
