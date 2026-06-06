import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { cursoService, categoriaService, usuarioService } from '../../services/api';

const ListaCursos: React.FC = () => {
  const [cursos, setCursos] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([cursoService.getAll(), categoriaService.getAll(), usuarioService.getAll()])
      .then(([c, cat, u]) => { setCursos(c); setCategorias(cat); setUsuarios(u); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const catNome = (id: number) => categorias.find(c => c.id === id)?.nome || '-';
  const instrNome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';

  const nivelBadge: any = { 'Iniciante': 'success', 'Intermediário': 'warning', 'Avançado': 'danger' };

  const handleDelete = async (id: number) => {
    if (window.confirm('Deseja excluir este curso?')) {
      await cursoService.remove(id);
      load();
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <PageHeader title="Cursos" subtitle={`${cursos.length} cursos cadastrados`} action={{ label: 'Novo Curso', to: '/cursos/novo' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoria</th>
                <th>Instrutor</th>
                <th>Nível</th>
                <th>Aulas</th>
                <th>Horas</th>
                <th>Publicação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {cursos.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.titulo}</strong></td>
                  <td>{catNome(c.idCategoria)}</td>
                  <td>{instrNome(c.idInstrutor)}</td>
                  <td><span className={`badge bg-${nivelBadge[c.nivel] || 'secondary'}`}>{c.nivel}</span></td>
                  <td>{c.totalAulas}</td>
                  <td>{c.totalHoras}h</td>
                  <td>{c.dataPublicacao}</td>
                  <td>
                    <Link to={`/cursos/editar/${c.id}`} className="btn btn-sm btn-outline-primary me-1">Editar</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {cursos.length === 0 && <p className="text-center py-4" style={{color:'var(--text-muted)'}}>Nenhum curso cadastrado.</p>}
        </div>
      </div>
    </div>
  );
};

export default ListaCursos;