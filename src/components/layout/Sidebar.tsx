import React from 'react';
import { NavLink } from 'react-router-dom';

const sections = [
  { title: 'Geral', items: [
    { to: '/', icon: '📊', label: 'Dashboard' },
  ]},
  { title: 'Acadêmico', items: [
    { to: '/cursos', icon: '📚', label: 'Cursos' },
    { to: '/categorias', icon: '🏷️', label: 'Categorias' },
    { to: '/modulos', icon: '📦', label: 'Módulos' },
    { to: '/aulas', icon: '🎬', label: 'Aulas' },
    { to: '/trilhas', icon: '🛤️', label: 'Trilhas' },
  ]},
  { title: 'Usuários', items: [
    { to: '/usuarios', icon: '👥', label: 'Usuários' },
    { to: '/matriculas', icon: '📝', label: 'Matrículas' },
    { to: '/progresso', icon: '📈', label: 'Progresso' },
    { to: '/certificados', icon: '🏆', label: 'Certificados' },
  ]},
  { title: 'Financeiro', items: [
    { to: '/planos', icon: '💎', label: 'Planos' },
    { to: '/assinaturas', icon: '🔄', label: 'Assinaturas' },
    { to: '/checkout', icon: '💳', label: 'Checkout' },
    { to: '/pagamentos', icon: '💰', label: 'Pagamentos' },
  ]},
];

const Sidebar: React.FC = () => (
  <aside className="sidebar">
    {sections.map(sec => (
      <div key={sec.title}>
        <div className="nav-section-title">{sec.title}</div>
        {sec.items.map(item => (
          <NavLink key={item.to} to={item.to} end={item.to==='/'} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    ))}
  </aside>
);

export default Sidebar;
