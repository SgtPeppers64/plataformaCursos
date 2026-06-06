import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cursoService, usuarioService, matriculaService, pagamentoService } from '../../services/api';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ cursos: 0, usuarios: 0, matriculas: 0, receita: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      cursoService.getAll(),
      usuarioService.getAll(),
      matriculaService.getAll(),
      pagamentoService.getAll(),
    ]).then(([cursos, usuarios, matriculas, pagamentos]) => {
      const receita = pagamentos.reduce((s: number, p: any) => s + Number(p.valorPago), 0);
      setStats({ cursos: cursos.length, usuarios: usuarios.length, matriculas: matriculas.length, receita });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Cursos', value: stats.cursos, icon: '📚', color: '#6366f1', link: '/cursos' },
    { label: 'Usuários', value: stats.usuarios, icon: '👥', color: '#10b981', link: '/usuarios' },
    { label: 'Matrículas', value: stats.matriculas, icon: '📝', color: '#f59e0b', link: '/matriculas' },
    { label: 'Receita', value: `R$ ${stats.receita.toFixed(2)}`, icon: '💰', color: '#ec4899', link: '/pagamentos' },
  ];

  const quickLinks = [
    { to: '/cursos/novo', label: 'Novo Curso', icon: '📚' },
    { to: '/usuarios/novo', label: 'Novo Usuário', icon: '👤' },
    { to: '/matriculas/nova', label: 'Nova Matrícula', icon: '📝' },
    { to: '/checkout', label: 'Checkout', icon: '💳' },
    { to: '/certificados', label: 'Certificados', icon: '🏆' },
    { to: '/trilhas/nova', label: 'Nova Trilha', icon: '🛤️' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Visão geral da plataforma</p>
      </div>
      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" style={{color:'var(--accent)'}}></div>
        </div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            {cards.map(c => (
              <div key={c.label} className="col-6 col-xl-3">
                <Link to={c.link} className="text-decoration-none">
                  <div className="stat-card d-flex align-items-center gap-3">
                    <div className="stat-icon" style={{background: c.color + '22'}}>
                      <span style={{fontSize:'1.4rem'}}>{c.icon}</span>
                    </div>
                    <div>
                      <div style={{fontSize:'1.5rem', fontWeight:700, color:'var(--text)'}}>{c.value}</div>
                      <div style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{c.label}</div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-header">Ações Rápidas</div>
            <div className="card-body">
              <div className="row g-2">
                {quickLinks.map(l => (
                  <div key={l.to} className="col-6 col-md-4 col-lg-2">
                    <Link to={l.to} className="btn btn-outline-primary w-100 d-flex flex-column align-items-center gap-1 py-3">
                      <span style={{fontSize:'1.5rem'}}>{l.icon}</span>
                      <span style={{fontSize:'0.75rem'}}>{l.label}</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;