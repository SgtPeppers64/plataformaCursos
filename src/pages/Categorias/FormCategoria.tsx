import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { categoriaService } from '../../services/api';

const FormCategoria: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: '', descricao: '' });

  useEffect(() => {
    if (id) categoriaService.getById(Number(id)).then(d => setForm({ nome: d.nome, descricao: d.descricao }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (id) await categoriaService.update(Number(id), form);
    else await categoriaService.create(form);
    navigate('/categorias');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Categoria' : 'Nova Categoria'} />
      <div className="card" style={{maxWidth:500}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome *</label>
              <input name="nome" className="form-control" value={form.nome} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Descrição</label>
              <textarea name="descricao" className="form-control" rows={3} value={form.descricao} onChange={handleChange} />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/categorias')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormCategoria;