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

### 1. Importe o repositório

Em [vercel.com](https://vercel.com) → **Add New… → Project** e selecione o repositório `toma-app-financas`. A Vercel detecta o Next.js automaticamente — não mude nenhum dos comandos de build.

### 2. Configure as variáveis de ambiente

Em **Environment Variables**, adicione (marque os três ambientes: Production, Preview, Development):

| Nome | Valor |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL do seu projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | chave `anon public` do Supabase |

> ⚠️ **Nunca** adicione a `service_role key` aqui. Esse projeto não usa, e ela **nunca** deve ir para o frontend — quem coloca uma `service_role` no Vercel a expõe a qualquer pessoa que abrir o DevTools. As chaves `anon` são seguras porque o RLS do banco impede acesso a dados de outros usuários.

### 3. Clique em **Deploy** e copie a URL final

Algo como `https://toma-app-financas.vercel.app`.

### 4. Atualize o Supabase para aceitar a URL da Vercel

Sem isso, **o e-mail de confirmação de cadastro continuará apontando para `localhost:3000`** e o login em produção quebra.

No painel do Supabase → **Authentication → URL Configuration**:

- **Site URL**: cole `https://SEU-APP.vercel.app`
- **Redirect URLs** (adicione todas):
  - `https://SEU-APP.vercel.app/**`
  - `http://localhost:3000/**` (mantém o desenvolvimento local funcionando)

Salve. A partir do próximo cadastro, o link de confirmação no e-mail apontará para a URL correta.

## 📝 Categorias pré-definidas

Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Salário, Freelance, Outros.

## 📄 Licença

MIT
