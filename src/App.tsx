import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard/Dashboard';
import ListaCursos from './pages/Cursos/ListaCursos';
import FormCurso from './pages/Cursos/FormCurso';
import ListaCategorias from './pages/Categorias/ListaCategorias';
import FormCategoria from './pages/Categorias/FormCategoria';
import ListaUsuarios from './pages/Usuarios/ListaUsuarios';
import FormUsuario from './pages/Usuarios/FormUsuario';
import ListaModulos from './pages/Modulos/ListaModulos';
import FormModulo from './pages/Modulos/FormModulo';
import ListaAulas from './pages/Aulas/ListaAulas';
import FormAula from './pages/Aulas/FormAula';
import ListaMatriculas from './pages/Matriculas/ListaMatriculas';
import FormMatricula from './pages/Matriculas/FormMatricula';
import ListaProgresso from './pages/Progresso/ListaProgresso';
import ListaTrilhas from './pages/Trilhas/ListaTrilhas';
import FormTrilha from './pages/Trilhas/FormTrilha';
import ListaCertificados from './pages/Certificados/ListaCertificados';
import ListaPlanos from './pages/Planos/ListaPlanos';
import FormPlano from './pages/Planos/FormPlano';
import ListaAssinaturas from './pages/Assinaturas/ListaAssinaturas';
import Checkout from './pages/Pagamentos/Checkout';
import ListaPagamentos from './pages/Pagamentos/ListaPagamentos';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <div className="d-flex">
          <Sidebar />
          <main className="main-content flex-grow-1 p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/cursos" element={<ListaCursos />} />
              <Route path="/cursos/novo" element={<FormCurso />} />
              <Route path="/cursos/editar/:id" element={<FormCurso />} />
              <Route path="/categorias" element={<ListaCategorias />} />
              <Route path="/categorias/nova" element={<FormCategoria />} />
              <Route path="/categorias/editar/:id" element={<FormCategoria />} />
              <Route path="/usuarios" element={<ListaUsuarios />} />
              <Route path="/usuarios/novo" element={<FormUsuario />} />
              <Route path="/usuarios/editar/:id" element={<FormUsuario />} />
              <Route path="/modulos" element={<ListaModulos />} />
              <Route path="/modulos/novo" element={<FormModulo />} />
              <Route path="/modulos/editar/:id" element={<FormModulo />} />
              <Route path="/aulas" element={<ListaAulas />} />
              <Route path="/aulas/nova" element={<FormAula />} />
              <Route path="/aulas/editar/:id" element={<FormAula />} />
              <Route path="/matriculas" element={<ListaMatriculas />} />
              <Route path="/matriculas/nova" element={<FormMatricula />} />
              <Route path="/progresso" element={<ListaProgresso />} />
              <Route path="/trilhas" element={<ListaTrilhas />} />
              <Route path="/trilhas/nova" element={<FormTrilha />} />
              <Route path="/trilhas/editar/:id" element={<FormTrilha />} />
              <Route path="/certificados" element={<ListaCertificados />} />
              <Route path="/planos" element={<ListaPlanos />} />
              <Route path="/planos/novo" element={<FormPlano />} />
              <Route path="/planos/editar/:id" element={<FormPlano />} />
              <Route path="/assinaturas" element={<ListaAssinaturas />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/pagamentos" element={<ListaPagamentos />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
