import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { usuarioService } from '../../services/api';

const FormUsuario: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nomeCompleto:'', email:'', senhaHash:'', dataCadastro: new Date().toISOString().split('T')[0], tipo:'aluno' });

  useEffect(() => {
    if (id) usuarioService.getById(Number(id)).then(d => setForm({ nomeCompleto: d.nomeCompleto, email: d.email, senhaHash: d.senhaHash, dataCadastro: d.dataCadastro, tipo: d.tipo }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (id) await usuarioService.update(Number(id), form);
    else await usuarioService.create(form);
    navigate('/usuarios');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Usuário' : 'Novo Usuário'} />
      <div className="card" style={{maxWidth:500}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome Completo *</label>
              <input name="nomeCompleto" className="form-control" value={form.nomeCompleto} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Senha *</label>
              <input name="senhaHash" type="password" className="form-control" value={form.senhaHash} onChange={handleChange} required />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label">Tipo</label>
                <select name="tipo" className="form-select" value={form.tipo} onChange={handleChange}>
                  <option value="aluno">Aluno</option>
                  <option value="instrutor">Instrutor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Data de Cadastro</label>
                <input name="dataCadastro" type="date" className="form-control" value={form.dataCadastro} onChange={handleChange} />
              </div>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/usuarios')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormUsuario;