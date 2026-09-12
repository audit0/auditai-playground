import { createClient } from "@supabase/supabase-js";

/**
 * Server-side client with the service-role key, reused for every request, as AI tools often
 * generate it. The service role bypasses Row Level Security entirely.
 */
export function createServiceRoleClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
}

/** Per-request client carrying the caller's JWT: its queries run under RLS as that user. */
export function createRequestClient(token: string) {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
}

export function bearerToken(req: Request): string | null {
  const auth = req.headers.get("authorization") ?? "";
  return auth.startsWith("Bearer ") ? auth.slice(7) : null;
}

export async function getUserFromRequest(req: Request) {
  const token = bearerToken(req);
  if (!token) return null;
  const { data, error } = await createServiceRoleClient().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}
