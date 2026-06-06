import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { aulaService, moduloService } from '../../services/api';

const ListaAulas: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [modulos, setModulos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => Promise.all([aulaService.getAll(), moduloService.getAll()])
    .then(([a, m]) => { setItems(a); setModulos(m); setLoading(false); });
  useEffect(() => { load(); }, []);

  const moduloNome = (id: number) => modulos.find(m => m.id === id)?.titulo || '-';
  const tipoBadge: any = { 'Vídeo': 'primary', 'Texto': 'info', 'Quiz': 'warning' };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir aula?')) { await aulaService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Aulas" subtitle={`${items.length} aulas`} action={{ label: 'Nova Aula', to: '/aulas/nova' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Título</th><th>Módulo</th><th>Tipo</th><th>Duração</th><th>Ordem</th><th>Ações</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td><strong>{i.titulo}</strong></td>
                  <td>{moduloNome(i.idModulo)}</td>
                  <td><span className={`badge bg-${tipoBadge[i.tipoConteudo] || 'secondary'}`}>{i.tipoConteudo}</span></td>
                  <td>{i.duracaoMinutos} min</td>
                  <td>{i.ordem}</td>
                  <td>
                    <Link to={`/aulas/editar/${i.id}`} className="btn btn-sm btn-outline-primary me-1">Editar</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(i.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ListaAulas;