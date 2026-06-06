import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { planoService } from '../../services/api';

const FormPlano: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome:'', descricao:'', preco:0, duracaoMeses:1 });

  useEffect(() => {
    if (id) planoService.getById(Number(id)).then(d => setForm({ nome: d.nome, descricao: d.descricao, preco: d.preco, duracaoMeses: d.duracaoMeses }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, preco: Number(form.preco), duracaoMeses: Number(form.duracaoMeses) };
    if (id) await planoService.update(Number(id), data);
    else await planoService.create(data);
    navigate('/planos');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Plano' : 'Novo Plano'} />
      <div className="card" style={{maxWidth:450}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome *</label>
              <input name="nome" className="form-control" value={form.nome} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Descrição</label>
              <textarea name="descricao" className="form-control" rows={2} value={form.descricao} onChange={handleChange} />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label">Preço (R$) *</label>
                <input name="preco" type="number" step="0.01" className="form-control" value={form.preco} onChange={handleChange} required min={0} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Duração (meses) *</label>
                <input name="duracaoMeses" type="number" className="form-control" value={form.duracaoMeses} onChange={handleChange} required min={1} />
              </div>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/planos')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormPlano;