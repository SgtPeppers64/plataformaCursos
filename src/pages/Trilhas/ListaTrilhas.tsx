import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { trilhaService, categoriaService } from '../../services/api';

const ListaTrilhas: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => Promise.all([trilhaService.getAll(), categoriaService.getAll()])
    .then(([t, c]) => { setItems(t); setCategorias(c); setLoading(false); });
  useEffect(() => { load(); }, []);

  const catNome = (id: number) => categorias.find(c => c.id === id)?.nome || '-';

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir trilha?')) { await trilhaService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Trilhas de Conhecimento" subtitle={`${items.length} trilhas`} action={{ label: 'Nova Trilha', to: '/trilhas/nova' }} />
      <div className="row g-3">
        {items.map(t => (
          <div key={t.id} className="col-md-6 col-lg-4">
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="mb-0" style={{color:'var(--accent-light)'}}>{t.titulo}</h5>
                  <span className="badge" style={{background:'var(--surface-light)'}}>{catNome(t.idCategoria)}</span>
                </div>
                <p style={{color:'var(--text-muted)', fontSize:'0.875rem'}}>{t.descricao}</p>
                <div className="d-flex gap-2 mt-auto">
                  <Link to={`/trilhas/editar/${t.id}`} className="btn btn-sm btn-outline-primary">Editar</Link>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(t.id)}>Excluir</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ListaTrilhas;