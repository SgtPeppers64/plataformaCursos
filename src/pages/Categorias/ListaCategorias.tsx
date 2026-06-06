import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { categoriaService } from '../../services/api';

const ListaCategorias: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => categoriaService.getAll().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir categoria?')) { await categoriaService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Categorias" subtitle={`${items.length} categorias`} action={{ label: 'Nova Categoria', to: '/categorias/nova' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>#</th><th>Nome</th><th>Descrição</th><th>Ações</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{i.id}</td><td><strong>{i.nome}</strong></td><td>{i.descricao}</td>
                  <td>
                    <Link to={`/categorias/editar/${i.id}`} className="btn btn-sm btn-outline-primary me-1">Editar</Link>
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
export default ListaCategorias;