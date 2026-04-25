@AGENTS.md

# Toma — App de Finanças Pessoais

## Visão geral
Web app de gestão financeira pessoal. Usuário cadastra receitas e despesas, visualiza dashboard com saldo/totais, filtra e exporta CSV.

## Stack
- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (sintaxe nova: `@import "tailwindcss"`, `@theme inline`, sem `tailwind.config.js`)
- **shadcn/ui** (componentes em `src/components/ui/`)
- **Supabase** (Auth + PostgreSQL + RLS)
- **Recharts** para gráficos
- **lucide-react** para ícones

## Mudanças importantes do Next.js 16
- `middleware.ts` foi renomeado para **`proxy.ts`** (mesma função). Usar `proxy.ts` na raiz do projeto.
- `params` e `searchParams` em páginas/route handlers são **Promises** — sempre `await`.
- Default to async server components; usar `"use client"` apenas quando precisar de hooks/eventos do navegador.

## Convenções
- **Idioma**: nomes de funções, variáveis, comentários e textos da UI em **português**.
- **Comentários**: apenas o "porquê" quando não óbvio. Sem comentários redundantes.
- **Server Components por padrão**, Client Components (`"use client"`) só quando necessário (formulários interativos, gráficos, hooks).
- Buscar dados sempre no **servidor** (Server Component ou Server Action) usando `createClient()` do Supabase server-side.
- Mutações via **Server Actions** (arquivos com `"use server"`).
- **Validação** de inputs com tipos estritos. Mensagens de erro amigáveis em português.
- **Estados de loading** sempre visíveis (`Skeleton` da shadcn).
- **Layout responsivo** (mobile-first com Tailwind: `sm:`, `md:`, `lg:`).

## Estrutura de pastas
```
src/
├── app/
│   ├── layout.tsx              raiz (fontes, Toaster, metadata)
│   ├── page.tsx                landing page
│   ├── (auth)/                 rotas públicas de autenticação
│   │   ├── login/page.tsx
│   │   └── cadastro/page.tsx
│   └── (app)/                  rotas protegidas (precisa estar logado)
│       ├── layout.tsx          shell autenticado (header + nav)
│       ├── dashboard/page.tsx
│       └── transacoes/page.tsx
├── components/
│   ├── ui/                     componentes do shadcn
│   └── ...                     componentes próprios
├── lib/
│   ├── utils.ts                helpers (cn)
│   ├── supabase/               clientes Supabase (browser + server)
│   ├── categorias.ts           categorias pré-definidas
│   └── formato.ts              formatadores (moeda, data)
└── proxy.ts                    Next 16 middleware (auth)
```

## Categorias pré-definidas
Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Salário, Freelance, Outros.

## Boas práticas
1. Tratamento de erros com `try/catch` e mensagens amigáveis (toast com sonner).
2. Validar entradas (data inicial ≤ data final, valor > 0).
3. Sempre garantir RLS no Supabase: usuário só vê próprias transações.
4. Tags HTML semânticas (`<header>`, `<main>`, `<section>`, `<table>`).
5. Funções reutilizáveis em `src/lib/`.

## Perfil do usuário
Profissional não técnico aprendendo desenvolvimento web. Explicar conceitos de forma didática, em português, sem jargões. Quando inevitável, explicar o termo na hora.

## Como rodar
```bash
npm run dev   # desenvolvimento (localhost:3000)
npm run build # build de produção
npm start     # servidor de produção
```
