import axios from 'axios';

const API_BASE = 'http://localhost:3001';

export const api = axios.create({ baseURL: API_BASE });

function createService<T>(endpoint: string) {
  return {
    getAll: () => api.get<T[]>(`/${endpoint}`).then(r => r.data),
    getById: (id: number) => api.get<T>(`/${endpoint}/${id}`).then(r => r.data),
    create: (data: T) => api.post<T>(`/${endpoint}`, data).then(r => r.data),
    update: (id: number, data: T) => api.put<T>(`/${endpoint}/${id}`, data).then(r => r.data),
    remove: (id: number) => api.delete(`/${endpoint}/${id}`).then(r => r.data),
    getByFilter: (params: Record<string, any>) =>
      api.get<T[]>(`/${endpoint}`, { params }).then(r => r.data),
  };
}

export const usuarioService = createService<any>('usuarios');
export const categoriaService = createService<any>('categorias');
export const cursoService = createService<any>('cursos');
export const moduloService = createService<any>('modulos');
export const aulaService = createService<any>('aulas');
export const matriculaService = createService<any>('matriculas');
export const progressoService = createService<any>('progressoAulas');
export const avaliacaoService = createService<any>('avaliacoes');
export const trilhaService = createService<any>('trilhas');
export const trilhaCursoService = createService<any>('trilhasCursos');
export const certificadoService = createService<any>('certificados');
export const planoService = createService<any>('planos');
export const assinaturaService = createService<any>('assinaturas');
export const pagamentoService = createService<any>('pagamentos');
