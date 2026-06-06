import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { pagamentoService, assinaturaService, usuarioService, planoService } from '../../services/api';

const ListaPagamentos: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [assinaturas, setAssinaturas] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [planos, setPlanos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([pagamentoService.getAll(), assinaturaService.getAll(), usuarioService.getAll(), planoService.getAll()])
      .then(([p, a, u, pl]) => { setItems(p); setAssinaturas(a); setUsuarios(u); setPlanos(pl); setLoading(false); });
  }, []);

  const getUsuario = (idAss: number) => {
    const ass = assinaturas.find(a => a.id === idAss);
    if (!ass) return '-';
    return usuarios.find(u => u.id === ass.idUsuario)?.nomeCompleto || '-';
  };

  const getPlano = (idAss: number) => {
    const ass = assinaturas.find(a => a.id === idAss);
    if (!ass) return '-';
    return planos.find(p => p.id === ass.idPlano)?.nome || '-';
  };

  const total = items.reduce((s, p) => s + Number(p.valorPago), 0);

  const metodoBadge: any = { 'PIX': 'success', 'Boleto': 'warning', 'Cartão de Crédito': 'info', 'Cartão de Débito': 'primary' };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Pagamentos" subtitle={`${items.length} transações | Total: R$ ${total.toFixed(2)}`} />
      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Usuário</th><th>Plano</th><th>Valor</th><th>Método</th><th>Data</th><th>Transação</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{getUsuario(i.idAssinatura)}</td>
                  <td>{getPlano(i.idAssinatura)}</td>
                  <td><strong style={{color:'var(--success)'}}>R$ {Number(i.valorPago).toFixed(2)}</strong></td>
                  <td><span className={`badge bg-${metodoBadge[i.metodoPagamento] || 'secondary'}`}>{i.metodoPagamento}</span></td>
                  <td>{i.dataPagamento}</td>
                  <td><code style={{color:'var(--text-muted)', fontSize:'0.75rem'}}>{i.idTransacaoGateway}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ListaPagamentos;