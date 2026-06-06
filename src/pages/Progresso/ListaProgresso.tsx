import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { progressoService, usuarioService, aulaService } from '../../services/api';

const ListaProgresso: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [aulas, setAulas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ idUsuario:'', idAula:'', dataConclusao: new Date().toISOString().split('T')[0], status:'Concluído' });
  const [msg, setMsg] = useState('');

  const load = () => Promise.all([progressoService.getAll(), usuarioService.getAll(), aulaService.getAll()])
    .then(([p, u, a]) => { setItems(p); setUsuarios(u); setAulas(a); setLoading(false); });
  useEffect(() => { load(); }, []);

  const nomeUsuario = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const nomeAula = (id: number) => aulas.find(a => a.id === id)?.titulo || '-';

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await progressoService.create({ ...form, idUsuario: Number(form.idUsuario), idAula: Number(form.idAula) });
    setMsg('Progresso registrado!');
    load();
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Progresso de Aulas" subtitle="Controle de conclusão" />
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">Registrar Conclusão</div>
            <div className="card-body">
              {msg && <div className="alert alert-success py-2">{msg}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Usuário</label>
                  <select name="idUsuario" className="form-select" value={form.idUsuario} onChange={handleChange} required>
                    <option value="">Selecione...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Aula</label>
                  <select name="idAula" className="form-select" value={form.idAula} onChange={handleChange} required>
                    <option value="">Selecione...</option>
                    {aulas.map(a => <option key={a.id} value={a.id}>{a.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Data</label>
                  <input name="dataConclusao" type="date" className="form-control" value={form.dataConclusao} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary w-100">Registrar</button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <div className="card">
            <div className="card-body p-0">
              <table className="table mb-0">
                <thead><tr><th>Usuário</th><th>Aula</th><th>Data</th><th>Status</th></tr></thead>
                <tbody>
                  {items.map((i, idx) => (
                    <tr key={idx}>
                      <td>{nomeUsuario(i.idUsuario)}</td>
                      <td>{nomeAula(i.idAula)}</td>
                      <td>{i.dataConclusao}</td>
                      <td><span className="badge bg-success">{i.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ListaProgresso;