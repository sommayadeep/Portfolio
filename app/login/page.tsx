import { auth, allowed } from "../../lib/auth";
import { redirect } from "next/navigation";
export const metadata = { robots: { index: false } };
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ failed?: string }>;
}) {
  return (
    <section>
      <h1>Administrator sign in</h1>
      <form
        action={async (f) => {
          "use server";
          const client = await auth();
          const { data, error } = await client.signInWithPassword({
            email: process.env.ADMIN_EMAIL!,
            password: String(f.get("password")),
          });
          if (error || !allowed(data.user)) redirect("/login?failed=1");
          redirect("/admin");
        }}
      >
        <label>
          Password
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </label>
        <button>Sign in</button>
      </form>
      {(await searchParams).failed && <p>Sign in failed.</p>}
    </section>
  );
}
