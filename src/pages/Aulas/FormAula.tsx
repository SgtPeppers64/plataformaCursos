import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { aulaService, moduloService } from '../../services/api';

const FormAula: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [modulos, setModulos] = useState<any[]>([]);
  const [form, setForm] = useState({ idModulo:'', titulo:'', tipoConteudo:'Vídeo', urlConteudo:'', duracaoMinutos:0, ordem:1 });

  useEffect(() => {
    moduloService.getAll().then(setModulos);
    if (id) aulaService.getById(Number(id)).then(d => setForm({ idModulo: d.idModulo, titulo: d.titulo, tipoConteudo: d.tipoConteudo, urlConteudo: d.urlConteudo, duracaoMinutos: d.duracaoMinutos, ordem: d.ordem }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, idModulo: Number(form.idModulo), duracaoMinutos: Number(form.duracaoMinutos), ordem: Number(form.ordem) };
    if (id) await aulaService.update(Number(id), data);
    else await aulaService.create(data);
    navigate('/aulas');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Aula' : 'Nova Aula'} />
      <div className="card" style={{maxWidth:600}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Módulo *</label>
              <select name="idModulo" className="form-select" value={form.idModulo} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {modulos.map(m => <option key={m.id} value={m.id}>{m.titulo}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Título *</label>
              <input name="titulo" className="form-control" value={form.titulo} onChange={handleChange} required />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label">Tipo</label>
                <select name="tipoConteudo" className="form-select" value={form.tipoConteudo} onChange={handleChange}>
                  <option>Vídeo</option><option>Texto</option><option>Quiz</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Duração (min)</label>
                <input name="duracaoMinutos" type="number" className="form-control" value={form.duracaoMinutos} onChange={handleChange} min={0} />
              </div>
              <div className="col-md-4">
                <label className="form-label">Ordem</label>
                <input name="ordem" type="number" className="form-control" value={form.ordem} onChange={handleChange} min={1} />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">URL do Conteúdo</label>
              <input name="urlConteudo" className="form-control" value={form.urlConteudo} onChange={handleChange} />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/aulas')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormAula;