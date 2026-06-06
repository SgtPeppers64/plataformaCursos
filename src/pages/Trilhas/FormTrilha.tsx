import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { trilhaService, categoriaService } from '../../services/api';

const FormTrilha: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState<any[]>([]);
  const [form, setForm] = useState({ titulo: '', descricao: '', idCategoria: '' });

  useEffect(() => {
    categoriaService.getAll().then(setCategorias);
    if (id) trilhaService.getById(Number(id)).then(d => setForm({ titulo: d.titulo, descricao: d.descricao, idCategoria: d.idCategoria }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, idCategoria: Number(form.idCategoria) };
    if (id) await trilhaService.update(Number(id), data);
    else await trilhaService.create(data);
    navigate('/trilhas');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Trilha' : 'Nova Trilha'} />
      <div className="card" style={{maxWidth:500}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Título *</label>
              <input name="titulo" className="form-control" value={form.titulo} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Descrição</label>
              <textarea name="descricao" className="form-control" rows={3} value={form.descricao} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Categoria *</label>
              <select name="idCategoria" className="form-select" value={form.idCategoria} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
              </select>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/trilhas')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormTrilha;