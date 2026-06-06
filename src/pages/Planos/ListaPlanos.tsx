import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { planoService } from '../../services/api';

const ListaPlanos: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => planoService.getAll().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir plano?')) { await planoService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Planos" subtitle="Planos de assinatura" action={{ label: 'Novo Plano', to: '/planos/novo' }} />
      <div className="row g-3 mb-4">
        {items.map(p => (
          <div key={p.id} className="col-md-4">
            <div className="card h-100">
              <div className="card-body text-center p-4">
                <h5 style={{color:'var(--accent-light)'}}>{p.nome}</h5>
                <div style={{fontSize:'2.5rem', fontWeight:700, margin:'1rem 0'}}>
                  R$ {Number(p.preco).toFixed(2)}
                  <span style={{fontSize:'1rem', color:'var(--text-muted)'}}>/{p.duracaoMeses}mês</span>
                </div>
                <p style={{color:'var(--text-muted)', fontSize:'0.875rem'}}>{p.descricao}</p>
                <div className="d-flex gap-2 justify-content-center mt-3">
                  <Link to={`/planos/editar/${p.id}`} className="btn btn-sm btn-outline-primary">Editar</Link>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>Excluir</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ListaPlanos;