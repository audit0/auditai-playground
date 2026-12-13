# Audit AI playground

**Intentionally vulnerable. Do not deploy it, do not put real data in it.**

A small Next.js + Supabase invoicing app, built the way AI coding tools often build them, with three
authorization bugs left in on purpose. It exists so anyone can try [Audit AI](https://auditai.sh)
end to end on an app they control: find the bugs, prove them in a sandbox, apply the fix and watch
the proof turn green.

## The three bugs

| Where | What is wrong | What Audit AI does with it |
|---|---|---|
| `GET /api/invoices/[id]` | Any signed-in user reads any company's invoice: the query uses the service-role key and never checks the invoice belongs to the caller | Finds it, then **Prove it** reproduces it against a sandboxed copy with two synthetic companies |
| `GET /api/notes/[id]` | The route correctly runs as the caller, but `public.notes` was created without row level security, so every note is readable | Finds it, proposes a one-file migration, and **Prove it** applies that migration in the sandbox and runs the same attack again |
| `GET /api/invoices/[id]/total` | `public.invoice_total()` is `SECURITY DEFINER` and never asks who is calling | Finds it and proposes the migration that revokes it from the API roles |

## Try it

1. Scan: paste `https://github.com/<you>/auditai-playground` into the box at [auditai.sh](https://auditai.sh).
2. Open the report, press **Prove it in the sandbox** on a finding, wait a few minutes.
3. Locally, without an account: `npx auditai-scan .`
4. Inside Claude Code or Cursor: `claude mcp add auditai -- npx -y auditai-mcp` (see [auditai.sh/docs/mcp](https://auditai.sh/docs/mcp)).
5. Need an independent penetration test for SOC 2 or an enterprise security review? See [auditai.sh/enterprise](https://auditai.sh/enterprise).

Fork it to try it on your own account. The fixes are yours to apply; the point is to see a bug go
from "likely" to "reproduced" to "fixed and verified".

## License

Apache-2.0.
