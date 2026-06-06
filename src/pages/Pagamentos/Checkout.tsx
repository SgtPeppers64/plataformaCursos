import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { planoService, usuarioService, assinaturaService, pagamentoService } from '../../services/api';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const [planos, setPlanos] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [selectedPlano, setSelectedPlano] = useState<any>(null);
  const [form, setForm] = useState({ idUsuario:'', metodo:'Cartão de Crédito' });
  const [success, setSuccess] = useState(false);
  const [txnId, setTxnId] = useState('');

  useEffect(() => {
    Promise.all([planoService.getAll(), usuarioService.getAll()]).then(([p, u]) => { setPlanos(p); setUsuarios(u); });
  }, []);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlano || !form.idUsuario) return;
    const dataInicio = new Date().toISOString().split('T')[0];
    const dataFim = new Date(Date.now() + selectedPlano.duracaoMeses * 30 * 86400000).toISOString().split('T')[0];
    const assinatura = await assinaturaService.create({ idUsuario: Number(form.idUsuario), idPlano: selectedPlano.id, dataInicio, dataFim });
    const txn = `TXN-${Date.now()}`;
    await pagamentoService.create({ idAssinatura: assinatura.id, valorPago: selectedPlano.preco, dataPagamento: dataInicio, metodoPagamento: form.metodo, idTransacaoGateway: txn });
    setTxnId(txn);
    setSuccess(true);
  };

  if (success) return (
    <div>
      <PageHeader title="Pagamento Confirmado" />
      <div className="card text-center" style={{maxWidth:480, margin:'0 auto'}}>
        <div className="card-body p-5">
          <div style={{fontSize:'4rem'}}>✅</div>
          <h4 style={{color:'var(--success)', margin:'1rem 0 0.5rem'}}>Pagamento aprovado!</h4>
          <p style={{color:'var(--text-muted)'}}>Plano <strong>{selectedPlano?.nome}</strong> ativado com sucesso.</p>
          <div style={{background:'var(--surface-light)', borderRadius:8, padding:'0.75rem', fontFamily:'monospace', fontSize:'0.85rem', color:'var(--accent-light)'}}>
            ID da Transação: {txnId}
          </div>
          <div className="d-flex gap-2 justify-content-center mt-3">
            <button className="btn btn-outline-primary" onClick={() => navigate('/assinaturas')}>Ver Assinaturas</button>
            <button className="btn btn-primary" onClick={() => { setSuccess(false); setSelectedPlano(null); }}>Novo Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader title="Checkout" subtitle="Assine um plano" />
      <div className="row g-4">
        <div className="col-md-7">
          <h6 style={{color:'var(--text-muted)', marginBottom:'1rem', textTransform:'uppercase', letterSpacing:'1px', fontSize:'0.75rem'}}>Escolha seu plano</h6>
          <div className="row g-3 mb-4">
            {planos.map(p => (
              <div key={p.id} className="col-md-4" onClick={() => setSelectedPlano(p)} style={{cursor:'pointer'}}>
                <div className="card" style={{border: selectedPlano?.id === p.id ? '2px solid var(--accent)' : '1px solid var(--surface-light)'}}>
                  <div className="card-body text-center p-3">
                    <h6 style={{color: selectedPlano?.id === p.id ? 'var(--accent-light)' : 'var(--text)'}}>{p.nome}</h6>
                    <div style={{fontSize:'1.5rem', fontWeight:700}}>R$ {Number(p.preco).toFixed(2)}</div>
                    <div style={{fontSize:'0.75rem', color:'var(--text-muted)'}}>{p.duracaoMeses} mês(es)</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">Dados do Pagamento</div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Usuário *</label>
                  <select name="idUsuario" className="form-select" value={form.idUsuario} onChange={handleChange} required>
                    <option value="">Selecione o usuário...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Método de Pagamento</label>
                  <select name="metodo" className="form-select" value={form.metodo} onChange={handleChange}>
                    <option>Cartão de Crédito</option>
                    <option>Cartão de Débito</option>
                    <option>PIX</option>
                    <option>Boleto</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100" disabled={!selectedPlano}>
                  Confirmar Pagamento {selectedPlano ? `- R$ ${Number(selectedPlano.preco).toFixed(2)}` : ''}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card" style={{position:'sticky', top:80}}>
            <div className="card-header">Resumo do Pedido</div>
            <div className="card-body">
              {selectedPlano ? (
                <>
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{color:'var(--text-muted)'}}>Plano</span>
                    <strong>{selectedPlano.nome}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{color:'var(--text-muted)'}}>Duração</span>
                    <span>{selectedPlano.duracaoMeses} mês(es)</span>
                  </div>
                  <hr style={{borderColor:'var(--surface-light)'}} />
                  <div className="d-flex justify-content-between">
                    <strong>Total</strong>
                    <strong style={{color:'var(--accent-light)', fontSize:'1.2rem'}}>R$ {Number(selectedPlano.preco).toFixed(2)}</strong>
                  </div>
                </>
              ) : (
                <p style={{color:'var(--text-muted)', textAlign:'center'}}>Selecione um plano</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checkout;