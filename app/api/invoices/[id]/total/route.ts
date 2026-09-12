import { NextResponse } from "next/server";
import { bearerToken, createRequestClient } from "@/lib/supabase";

// GET /api/invoices/:id/total
// Hole 3: runs as the caller, so it looks protected. The number comes from public.invoice_total(),
// a SECURITY DEFINER function that skips the invoice policies and never asks who is calling.
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const token = bearerToken(req);
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = createRequestClient(token);
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { data, error } = await supabase.rpc("invoice_total", { invoice_id: id });
  if (error || data === null) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ total_cents: data });
}
