import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function criarClienteServidor() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // O método set lança erro quando chamado de Server Component.
            // Pode ser ignorado se você atualiza tokens via proxy.ts.
          }
        },
      },
    },
  );
}
