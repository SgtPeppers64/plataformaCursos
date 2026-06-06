import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { usuarioService } from '../../services/api';

const tipoBadge: any = { aluno: 'info', instrutor: 'warning', admin: 'danger' };

const ListaUsuarios: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => usuarioService.getAll().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir usuário?')) { await usuarioService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Usuários" subtitle={`${items.length} usuários`} action={{ label: 'Novo Usuário', to: '/usuarios/novo' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Nome</th><th>Email</th><th>Tipo</th><th>Cadastro</th><th>Ações</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td><strong>{i.nomeCompleto}</strong></td>
                  <td>{i.email}</td>
                  <td><span className={`badge bg-${tipoBadge[i.tipo] || 'secondary'}`}>{i.tipo}</span></td>
                  <td>{i.dataCadastro}</td>
                  <td>
                    <Link to={`/usuarios/editar/${i.id}`} className="btn btn-sm btn-outline-primary me-1">Editar</Link>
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
export default ListaUsuarios;