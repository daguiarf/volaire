# Volaire

Dashboard web para acompanhamento de ativos do mercado cripto em tempo real, com gráficos, comparativo de pares, watchlist e simulador de trades. Consome a API pública da [Kraken](https://docs.kraken.com/api/).

## Funcionalidades

- **Dashboard** — visão geral do mercado com gráfico de preço, top movers e ranking de ativos
- **Explorer** — navegue e filtre todos os pares disponíveis na Kraken
- **Comparativo** — compare dois ou mais ativos lado a lado
- **Watchlist** — acompanhe seus pares favoritos
- **Simulador** — simule operações de compra e venda
- **Status** — verifique o status dos serviços da Kraken

## Tecnologias

- [Next.js 16](https://nextjs.org/) + React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- [TanStack Query](https://tanstack.com/query) para cache e fetching
- [Redux Toolkit](https://redux-toolkit.js.org/) + [redux-persist](https://github.com/rt2zz/redux-persist) para estado global
- [Recharts](https://recharts.org/) para gráficos
- [Framer Motion](https://www.framer.com/motion/) para animações

## Pré-requisitos

- Node.js >= 22
- npm

## Instalação e uso local

```bash
# Clone o repositório
git clone https://github.com/dfilho13/volaire.git
cd volaire

# Instale as dependências
npm install

# Copie o arquivo de variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e ajuste os valores conforme necessário.

| Variável | Descrição | Padrão |
|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | Nome exibido na aplicação | `VOLAIRE` |
| `NEXT_PUBLIC_KRAKEN_API_URL` | URL base da API pública da Kraken | `https://api.kraken.com/0/public` |
| `NEXT_PUBLIC_DEFAULT_PAIR` | Par de ativos padrão ao abrir o dashboard | `XBTUSD` |

## Scripts disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run start    # Inicia o servidor de produção
npm run lint     # Linting com ESLint
```

## Docker

```bash
# Build e execução via Docker Compose
docker compose up --build
```

O container sobe na porta `3000` e carrega as variáveis do arquivo `.env.local`.
