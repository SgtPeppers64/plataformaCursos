import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => (
  <nav className="navbar app-navbar px-4">
    <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
      <span style={{fontSize:'1.5rem'}}>🎓</span>
      <span>EduPlataforma</span>
    </Link>
    <div className="d-flex align-items-center gap-3">
      <span style={{color:'var(--text-muted)', fontSize:'0.85rem'}}>Admin Panel</span>
      <div className="rounded-circle d-flex align-items-center justify-content-center"
        style={{width:32, height:32, background:'var(--accent)', fontSize:'0.8rem', fontWeight:700}}>
        A
      </div>
    </div>
  </nav>
);

export default Navbar;
