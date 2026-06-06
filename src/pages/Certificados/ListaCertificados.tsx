import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/shared/PageHeader';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { certificadoService, usuarioService, cursoService } from '../../services/api';

const ListaCertificados: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [cursos, setCursos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  const load = () => Promise.all([certificadoService.getAll(), usuarioService.getAll(), cursoService.getAll()])
    .then(([c, u, cu]) => { setItems(c); setUsuarios(u); setCursos(cu); setLoading(false); });
  useEffect(() => { load(); }, []);

  const nome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const curso = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';

  const gerar = async () => {
    const novo = {
      idUsuario: 1, idCurso: 1, idTrilha: null,
      codigoVerificacao: `CERT-${Date.now()}`,
      dataEmissao: new Date().toISOString().split('T')[0]
    };
    const cert = await certificadoService.create(novo);
    setSelected(cert);
    load();
  };

  if (loading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader title="Certificados" subtitle={`${items.length} certificados emitidos`} />
      <div className="d-flex gap-2 mb-4">
        <button className="btn btn-primary" onClick={gerar}>🏆 Gerar Certificado</button>
      </div>

      {selected && (
        <div className="card mb-4" style={{border:'2px solid var(--accent)', borderRadius:16, maxWidth:600}}>
          <div className="card-body text-center p-5">
            <div style={{fontSize:'3rem'}}>🏆</div>
            <h3 style={{color:'var(--accent)', margin:'1rem 0 0.5rem'}}>Certificado de Conclusão</h3>
            <p style={{color:'var(--text-muted)'}}>Este certificado é conferido a</p>
            <h4>{nome(selected.idUsuario)}</h4>
            <p>pelo curso <strong>{curso(selected.idCurso)}</strong></p>
            <div className="mt-3 p-2" style={{background:'var(--surface-light)', borderRadius:8, fontFamily:'monospace', fontSize:'0.85rem', color:'var(--accent-light)'}}>
              Código: {selected.codigoVerificacao}
            </div>
            <p style={{fontSize:'0.8rem', color:'var(--text-muted)', marginTop:'0.5rem'}}>Emitido em {selected.dataEmissao}</p>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body p-0">
          <table className="table mb-0">
            <thead><tr><th>Usuário</th><th>Curso</th><th>Código</th><th>Emissão</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id} onClick={() => setSelected(i)} style={{cursor:'pointer'}}>
                  <td>{nome(i.idUsuario)}</td>
                  <td>{curso(i.idCurso)}</td>
                  <td><code style={{color:'var(--accent-light)'}}>{i.codigoVerificacao}</code></td>
                  <td>{i.dataEmissao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ListaCertificados;