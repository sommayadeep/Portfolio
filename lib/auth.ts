import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export async function auth() {
  const jar = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => jar.getAll(),
        setAll: (list) => {
          try {
            list.forEach(({ name, value, options }) =>
              jar.set(name, value, options),
            );
          } catch {
            /* Server component cannot persist refresh */
          }
        },
      },
    },
  ).auth;
}
export function allowed(
  user?: { email?: string; email_confirmed_at?: string } | null,
) {
  return (
    !!user?.email_confirmed_at &&
    !!user.email &&
    user.email.toLowerCase() === process.env.ADMIN_EMAIL?.trim().toLowerCase()
  );
}
export async function requireAdmin() {
  const { data, error } = await (await auth()).getUser();
  if (error || !allowed(data.user)) redirect("/login");
}
