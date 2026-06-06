import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/shared/PageHeader';
import { cursoService, categoriaService, usuarioService } from '../../services/api';

const FormCurso: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [instrutores, setInstrutores] = useState<any[]>([]);
  const [form, setForm] = useState({ titulo:'', descricao:'', idInstrutor:'', idCategoria:'', nivel:'Iniciante', dataPublicacao:'', totalAulas:0, totalHoras:0 });
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([categoriaService.getAll(), usuarioService.getAll()]).then(([cats, users]) => {
      setCategorias(cats);
      setInstrutores(users.filter((u: any) => u.tipo === 'instrutor'));
    });
    if (isEdit) {
      cursoService.getById(Number(id)).then(c => setForm({ titulo: c.titulo, descricao: c.descricao, idInstrutor: c.idInstrutor, idCategoria: c.idCategoria, nivel: c.nivel, dataPublicacao: c.dataPublicacao, totalAulas: c.totalAulas, totalHoras: c.totalHoras }));
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<any>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titulo || !form.idCategoria || !form.idInstrutor) { setError('Preencha todos os campos obrigatórios.'); return; }
    const data = { ...form, idInstrutor: Number(form.idInstrutor), idCategoria: Number(form.idCategoria), totalAulas: Number(form.totalAulas), totalHoras: Number(form.totalHoras) };
    if (isEdit) await cursoService.update(Number(id), data);
    else await cursoService.create(data);
    navigate('/cursos');
  };

  return (
    <div>
      <PageHeader title={isEdit ? 'Editar Curso' : 'Novo Curso'} />
      <div className="card" style={{maxWidth:700}}>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Título *</label>
              <input name="titulo" className="form-control" value={form.titulo} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Descrição</label>
              <textarea name="descricao" className="form-control" rows={3} value={form.descricao} onChange={handleChange} />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label">Instrutor *</label>
                <select name="idInstrutor" className="form-select" value={form.idInstrutor} onChange={handleChange} required>
                  <option value="">Selecione...</option>
                  {instrutores.map(i => <option key={i.id} value={i.id}>{i.nomeCompleto}</option>)}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Categoria *</label>
                <select name="idCategoria" className="form-select" value={form.idCategoria} onChange={handleChange} required>
                  <option value="">Selecione...</option>
                  {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </select>
              </div>
            </div>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label">Nível</label>
                <select name="nivel" className="form-select" value={form.nivel} onChange={handleChange}>
                  <option>Iniciante</option>
                  <option>Intermediário</option>
                  <option>Avançado</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Total de Aulas</label>
                <input name="totalAulas" type="number" className="form-control" value={form.totalAulas} onChange={handleChange} min={0} />
              </div>
              <div className="col-md-4">
                <label className="form-label">Total de Horas</label>
                <input name="totalHoras" type="number" className="form-control" value={form.totalHoras} onChange={handleChange} min={0} />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Data de Publicação</label>
              <input name="dataPublicacao" type="date" className="form-control" value={form.dataPublicacao} onChange={handleChange} />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/cursos')}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormCurso;