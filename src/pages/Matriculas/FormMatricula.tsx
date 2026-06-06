import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { matriculaService, usuarioService, cursoService } from '../../services/api';

const FormMatricula: React.FC = () => {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [cursos, setCursos] = useState<any[]>([]);
  const [form, setForm] = useState({ idUsuario: '', idCurso: '', dataMatricula: new Date().toISOString().split('T')[0], dataConclusao: null });

  useEffect(() => {
    Promise.all([usuarioService.getAll(), cursoService.getAll()]).then(([u, c]) => { setUsuarios(u); setCursos(c); });
  }, []);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await matriculaService.create({ ...form, idUsuario: Number(form.idUsuario), idCurso: Number(form.idCurso) });
    navigate('/matriculas');
  };

  return (
    <div>
      <PageHeader title="Nova Matrícula" />
      <div className="card" style={{maxWidth:500}}>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Aluno *</label>
              <select name="idUsuario" className="form-select" value={form.idUsuario} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Curso *</label>
              <select name="idCurso" className="form-select" value={form.idCurso} onChange={handleChange} required>
                <option value="">Selecione...</option>
                {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Data de Matrícula</label>
              <input name="dataMatricula" type="date" className="form-control" value={form.dataMatricula} onChange={handleChange} />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Matricular</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/matriculas')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FormMatricula;