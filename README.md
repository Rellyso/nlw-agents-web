# NLW Agents

Projeto desenvolvido durante o evento NLW Agents da Rocketseat. Uma aplicação de salas interativas construída com React e TypeScript.

## 🚀 Tecnologias

- **React 19** - Biblioteca para construção da interface
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento client-side
- **TanStack Query** - Gerenciamento de estado assíncrono
- **Tailwind CSS** - Framework CSS utilitário
- **Radix UI** - Componentes acessíveis
- **Biome** - Formatter e linter

## 📁 Estrutura do Projeto

```
src/
├── components/ui/     # Componentes reutilizáveis
├── lib/              # Utilitários
├── pages/            # Páginas da aplicação
│   ├── create-room/  # Lista de salas
│   └── room/         # Detalhes da sala
└── app.tsx           # Configuração de rotas
```

## 🎯 Padrões Adotados

- **Componentes funcionais** com hooks
- **TypeScript strict** para máxima type safety
- **Arquitetura baseada em páginas** com React Router
- **Gerenciamento de estado** com TanStack Query
- **Acessibilidade** seguindo padrões WCAG
- **Code quality** com Biome + Ultracite

## ⚙️ Setup

### Pré-requisitos

- Node.js 18+
- npm/yarn/pnpm

### Instalação

```bash
# Clone o repositório
git clone <repository-url>

# Entre na pasta do projeto
cd nlw-agents/web

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build local
```

## 🔧 Configuração

O projeto utiliza configurações zero-config através do Ultracite, que gerencia automaticamente:

- Formatação de código com Biome
- Linting com regras de acessibilidade
- TypeScript strict mode
- Build otimizado com Vite

Para ajustar configurações específicas, edite:

- [`biome.jsonc`](biome.jsonc) - Configurações do Biome
- [`vite.config.ts`](vite.config.ts) - Configurações do Vite
- [`tailwind.config.js`] - Configurações do Tailwind (se necessário)

## 🌐 API

A aplicação consome uma API REST em `http://localhost:3333` para:

- Listar salas disponíveis
- Acessar detalhes de salas específicas

## 📝 Licença

Projeto desenvolvido durante o evento NLW Agents da [Rocketseat](https://rocketseat.com.br).
