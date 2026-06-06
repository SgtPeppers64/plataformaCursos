import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { matriculaService, usuarioService, cursoService } from '../../services/api';

const ListaMatriculas: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [cursos, setCursos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => Promise.all([matriculaService.getAll(), usuarioService.getAll(), cursoService.getAll()])
    .then(([m, u, c]) => { setItems(m); setUsuarios(u); setCursos(c); setLoading(false); });
  useEffect(() => { load(); }, []);

  const nome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const curso = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Matrículas" subtitle={`${items.length} matrículas`} action={{ label: 'Nova Matrícula', to: '/matriculas/nova' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Aluno</th><th>Curso</th><th>Data Matrícula</th><th>Conclusão</th><th>Status</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{nome(i.idUsuario)}</td>
                  <td>{curso(i.idCurso)}</td>
                  <td>{i.dataMatricula}</td>
                  <td>{i.dataConclusao || '-'}</td>
                  <td><span className={`badge ${i.dataConclusao ? 'bg-success' : 'bg-warning text-dark'}`}>{i.dataConclusao ? 'Concluído' : 'Em andamento'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ListaMatriculas;