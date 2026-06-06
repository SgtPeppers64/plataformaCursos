# EduPlataforma — Plataforma de Cursos Online

Projeto desenvolvido com **React + TypeScript + Bootstrap 5 + JSON Server**.

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- npm

### Instalação
```bash
npm install
```

### Executar (API + Frontend juntos)
```bash
npm run dev
```

Ou separadamente:
```bash
# Terminal 1 - JSON Server (API)
npm run server
# Roda em http://localhost:3001

# Terminal 2 - React App
npm start
# Roda em http://localhost:3000
```

## 📁 Estrutura do Projeto

```
src/
├── models/          # Interfaces TypeScript (entidades do banco)
│   └── index.ts
├── services/        # Camada de acesso à API (axios)
│   └── api.ts
├── components/
│   ├── layout/      # Navbar, Sidebar
│   └── shared/      # PageHeader, LoadingSpinner, AlertMessage
└── pages/
    ├── Dashboard/   # Visão geral com estatísticas
    ├── Cursos/      # CRUD de Cursos
    ├── Categorias/  # CRUD de Categorias
    ├── Usuarios/    # CRUD de Usuários
    ├── Modulos/     # CRUD de Módulos
    ├── Aulas/       # CRUD de Aulas
    ├── Matriculas/  # Matrículas de alunos
    ├── Progresso/   # Controle de progresso por aula
    ├── Trilhas/     # Trilhas de conhecimento
    ├── Certificados/# Geração e listagem de certificados
    ├── Planos/      # Planos de assinatura
    ├── Assinaturas/ # Assinaturas dos usuários
    └── Pagamentos/  # Checkout e histórico de pagamentos
```

## 🔌 API (JSON Server)

Base URL: `http://localhost:3001`

| Endpoint | Descrição |
|---|---|
| `/usuarios` | Usuários (alunos/instrutores) |
| `/categorias` | Categorias de cursos |
| `/cursos` | Cursos |
| `/modulos` | Módulos de um curso |
| `/aulas` | Aulas de um módulo |
| `/matriculas` | Matrículas de alunos em cursos |
| `/progressoAulas` | Progresso por aula |
| `/avaliacoes` | Avaliações de cursos |
| `/trilhas` | Trilhas de conhecimento |
| `/trilhasCursos` | Relação trilha ↔ curso |
| `/certificados` | Certificados emitidos |
| `/planos` | Planos de assinatura |
| `/assinaturas` | Assinaturas de usuários |
| `/pagamentos` | Histórico de pagamentos |

## 🛠️ Tecnologias

- **React 18** + **TypeScript**
- **React Router DOM v6** — roteamento SPA
- **Bootstrap 5** + **React Bootstrap** — UI responsiva
- **Axios** — consumo da API REST
- **JSON Server** — API REST simulada (persistência em `db.json`)
- **Concurrently** — rodar API e frontend juntos

## 📋 Funcionalidades

### Módulo Acadêmico
- ✅ CRUD de Categorias
- ✅ CRUD de Cursos (com relação Categoria + Instrutor + Nível)
- ✅ CRUD de Módulos (ordenados por curso)
- ✅ CRUD de Aulas (com tipo de conteúdo e ordem)
- ✅ Trilhas de Conhecimento (curadoria de cursos)

### Módulo de Usuários
- ✅ CRUD de Usuários (aluno/instrutor/admin)
- ✅ Matrículas em cursos
- ✅ Controle de Progresso por aula
- ✅ Emissão e visualização de Certificados

### Módulo Financeiro
- ✅ CRUD de Planos de Assinatura
- ✅ Checkout com seleção de plano e método de pagamento
- ✅ Geração de ID de Transação
- ✅ Histórico de Pagamentos
- ✅ Listagem de Assinaturas com status (ativa/expirada)
