import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { assinaturaService, usuarioService, planoService } from '../../services/api';

const ListaAssinaturas: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [planos, setPlanos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => Promise.all([assinaturaService.getAll(), usuarioService.getAll(), planoService.getAll()])
    .then(([a, u, p]) => { setItems(a); setUsuarios(u); setPlanos(p); setLoading(false); });
  useEffect(() => { load(); }, []);

  const nome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const plano = (id: number) => planos.find(p => p.id === id)?.nome || '-';

  const isAtiva = (dataFim: string) => new Date(dataFim) >= new Date();

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Assinaturas" subtitle={`${items.length} assinaturas`} action={{ label: 'Novo Checkout', to: '/checkout' }} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Usuário</th><th>Plano</th><th>Início</th><th>Fim</th><th>Status</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{nome(i.idUsuario)}</td>
                  <td>{plano(i.idPlano)}</td>
                  <td>{i.dataInicio}</td>
                  <td>{i.dataFim}</td>
                  <td><span className={`badge ${isAtiva(i.dataFim) ? 'bg-success' : 'bg-secondary'}`}>{isAtiva(i.dataFim) ? 'Ativa' : 'Expirada'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ListaAssinaturas;