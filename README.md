# Toma — App de Finanças Pessoais

App web de gestão financeira pessoal: registre receitas e despesas, organize por categoria e veja seu saldo do mês de forma visual.

## ✨ Funcionalidades

- 🔐 **Autenticação** com e-mail e senha (Supabase Auth)
- 📊 **Dashboard** com cards de Receitas, Despesas e Saldo do mês
- 🥧 **Gráfico de pizza** com despesas por categoria (Recharts)
- ➕ **CRUD completo** de transações (criar, editar, excluir)
- 🔍 **Filtros** por mês, ano, categoria e busca por descrição
- 📥 **Exportação CSV** das transações filtradas (compatível com Excel)
- 📱 **Layout responsivo** (desktop e mobile)
- 🛡️ **Row Level Security** — cada usuário só vê os próprios dados

## 🧱 Stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/) — Auth + PostgreSQL + RLS
- [Recharts](https://recharts.org/) para gráficos
- [Lucide](https://lucide.dev/) para ícones

## 🚀 Como rodar localmente

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure o Supabase

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e um novo projeto.
2. No painel do Supabase, vá em **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**. Isso cria a tabela `transacoes` e as políticas de segurança.
3. Em **Project Settings → API**, copie:
   - `Project URL`
   - `anon public key`

### 3. Crie o arquivo `.env.local`

Copie `.env.local.example` para `.env.local` e preencha com suas chaves:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica-aqui
```

### 4. Rode o servidor de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── (auth)/              rotas de login e cadastro
│   ├── (app)/               rotas protegidas (dashboard, transações)
│   ├── layout.tsx           layout raiz
│   └── page.tsx             landing page
├── components/
│   ├── ui/                  componentes do shadcn/ui
│   ├── dashboard/           gráfico e filtros do dashboard
│   └── transacoes/          dialogs e ações da página de transações
├── lib/
│   ├── supabase/            clientes Supabase (browser + server)
│   ├── categorias.ts        categorias pré-definidas
│   ├── consultas.ts         queries e cálculos
│   ├── formato.ts           formatadores (moeda, data)
│   └── tipos.ts             tipos TypeScript
└── proxy.ts                 proteção de rotas (Next 16: ex-middleware)

supabase/
└── schema.sql               schema do banco com RLS
```

## 🚢 Deploy na Vercel

1. Faça push deste repositório para o GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` com os valores do seu projeto Supabase.
4. Clique em **Deploy**.

## 📝 Categorias pré-definidas

Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Salário, Freelance, Outros.

## 📄 Licença

MIT
