---
titel: "Supabase permissions"
unter: "The two layers nobody explains."
suche: "“permission denied” in Supabase? Often a GRANT is missing. How row level security and GRANTs work together, and which three roles you need to check."
datum: 2026-06-02
minuten: 2
---

I spent hours debugging a single error: `permission denied for table thoughts`. The error message was clear. The cause was not.

The problem: Supabase doesn't have one, but **two** independent permission layers — and both need to be correct.

## Layer 1: Row Level Security (RLS)

RLS is what everyone talks about. You enable it on a table, define policies — who can read or write which rows. This is the visible, documented layer.

```
CREATE POLICY "thoughts_public_read"
  ON thoughts FOR SELECT
  TO anon, authenticated
  USING (status = 'published');
```

Looks good. Still doesn't work. Why?

## Layer 2: Table-Level GRANTs

Nobody talks about this — but beneath RLS lies a second layer: classic PostgreSQL GRANTs. These decide whether a role can *see* the table at all. Without a GRANT, even the best RLS policy is useless.

What caught me off guard: Supabase has **three different roles**, each requiring separate GRANTs:

| Role | Used for | GRANT |
| --- | --- | --- |
| `anon` | Portfolio reads published posts | `SELECT` |
| `authenticated` | Admin panel reads and writes | `SELECT, INSERT, UPDATE, DELETE` |
| `service_role` | Build script reads all posts | `ALL` |

The critical mistake was `service_role`. The build script that generates my blog posts uses the service role key — and it had no GRANT. Admin panel? Worked. Portfolio? Worked. But `node scripts/build-thoughts.mjs` failed.

## The complete fix

```
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT                         ON thoughts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON thoughts TO authenticated;
GRANT ALL                            ON thoughts TO service_role;
```

Plus the RLS policies on top. Always both together.

## The rule

With any `permission denied` error in Supabase: check GRANTs first, then RLS. Both layers, all roles. This isn't stated clearly anywhere in the official documentation — so now it's stated here.
