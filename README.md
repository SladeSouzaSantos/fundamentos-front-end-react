# Fundamentos de Front-End com React e Next.js

Repositório de estudos práticos dedicado ao desenvolvimento de aplicações web utilizando React, Next.js e TypeScript.

## Objetivo

Consolidar os fundamentos do desenvolvimento Front-End moderno por meio de exemplos práticos e progressivos, abrangendo desde a construção de componentes reutilizáveis até estratégias de recuperação de dados, autenticação e autorização.

Este projeto possui finalidade exclusivamente educacional e é atualizado conforme a evolução dos estudos.

## Tecnologias utilizadas

- React
- Next.js — App Router
- TypeScript
- JavaScript
- Tailwind CSS
- SWR
- JOSE
- JS Cookie
- Node.js
- Yarn 4
- Corepack

## Conteúdo estudado

### Nível 0 — Fundamentos

- JSX e TSX.
- Componentes funcionais.
- Props e tipagem.
- Destructuring.
- Spread e Rest Operators.
- Renderização de listas.
- Rotas dinâmicas.
- Composição de componentes.

### Nível 1 — Gerenciamento de estado local

- React Hooks.
- useState.
- useEffect.
- Manipulação de eventos.
- Componentes controlados.
- Componentes reutilizáveis.
- Renderização reativa.

### Nível 2 — Gerenciamento de estado compartilhado

- Context API.
- createContext.
- useContext.
- Context Providers.
- Compartilhamento de estado entre componentes.
- Persistência com Session Storage.
- Escopo de contextos utilizando layouts.

### Nível 3 — Data Fetching

- Server Components.
- Client Components.
- Server-Side e Client-Side.
- Fetch API.
- Promises, async e await.
- React Suspense.
- React use().
- Server Functions.
- Bibliotecas da comunidade.
- SWR.
- Cache e revalidação de dados.

### Nível 4 — Autenticação e autorização

- Autenticação e autorização.
- JSON Web Token (JWT).
- Bearer Token.
- Assinatura e verificação de tokens.
- Gerenciamento de sessões.
- Cookies.
- AuthContext e Custom Hooks.
- Role-Based Access Control (RBAC).
- Middleware e proteção de rotas.
- Route Handlers.
- Consumo de APIs protegidas.
- Requisições autenticadas no Client-Side e Server-Side.
- Funções auxiliares para comunicação HTTP.
- Renderização condicional baseada no estado de autenticação.

## Organização do projeto

O projeto é organizado em níveis progressivos de aprendizagem, com separação entre páginas, componentes, contextos e funções auxiliares.

- `src/app/` — Páginas, layouts e endpoints HTTP.
- `src/components/` — Componentes reutilizáveis.
- `src/context/` — Gerenciamento de estados compartilhados.
- `src/lib/` — Funções auxiliares e abstrações.
- `src/middleware.ts` — Interceptação e proteção de rotas.

## Execução local

Pré-requisitos:

- Node.js 24
- Corepack
- Yarn 4

Habilite o Corepack:

`corepack enable`

Instale as dependências:

`yarn install`

Configure um arquivo `.env.local` na raiz do projeto com as variáveis:

`JWT_ALGORITHM=HS256`

`JWT_SECRET=<sua-chave-secreta>`

Utilize uma chave secreta gerada localmente e não a versione no Git.

Inicie o servidor de desenvolvimento:

`yarn dev`

Acesse http://localhost:3000.

## Aviso de segurança

As implementações de autenticação e autorização possuem finalidade didática, utilizando usuários fictícios e mecanismos simplificados de gerenciamento de sessão.

O projeto não deve ser considerado uma implementação de segurança pronta para produção.

## Status

Em desenvolvimento contínuo, acompanhando a evolução dos estudos de React e Next.js.