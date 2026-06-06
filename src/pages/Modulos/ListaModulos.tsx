import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { moduloService, cursoService } from '../../services/api';

const ListaModulos: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [cursos, setCursos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => Promise.all([moduloService.getAll(), cursoService.getAll()])
    .then(([m, c]) => { setItems(m); setCursos(c); setLoading(false); });
  useEffect(() => { load(); }, []);

  const cursoNome = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir módulo?')) { await moduloService.remove(id); load(); }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Módulos" subtitle={`${items.length} módulos`} action={{ label: 'Novo Módulo', to: '/modulos/novo' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Título</th><th>Curso</th><th>Ordem</th><th>Ações</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td><strong>{i.titulo}</strong></td>
                  <td>{cursoNome(i.idCurso)}</td>
                  <td>{i.ordem}</td>
                  <td>
                    <Link to={`/modulos/editar/${i.id}`} className="btn btn-sm btn-outline-primary me-1">Editar</Link>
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
export default ListaModulos;