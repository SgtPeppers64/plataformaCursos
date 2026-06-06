import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { moduloService, cursoService } from '../../services/api';

const FormModulo: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cursos, setCursos] = useState<any[]>([]);
  const [form, setForm] = useState({ idCurso: '', titulo: '', ordem: 1 });

  useEffect(() => {
    cursoService.getAll().then(setCursos);
    if (id) moduloService.getById(Number(id)).then(d => setForm({ idCurso: d.idCurso, titulo: d.titulo, ordem: d.ordem }));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, idCurso: Number(form.idCurso), ordem: Number(form.ordem) };
    if (id) await moduloService.update(Number(id), data);
    else await moduloService.create(data);
    navigate('/modulos');
  };

  return (
    <div>
      <PageHeader title={id ? 'Editar Módulo' : 'Novo Módulo'} />
      <div className="card" style={{maxWidth:500}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Curso *</label>
              <select name="idCurso" className="form-select" value={form.idCurso} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Título *</label>
              <input name="titulo" className="form-control" value={form.titulo} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Ordem</label>
              <input name="ordem" type="number" className="form-control" value={form.ordem} onChange={handleChange} min={1} />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/modulos')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormModulo;