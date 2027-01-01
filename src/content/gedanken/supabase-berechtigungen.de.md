---
titel: "Supabase-Berechtigungen"
unter: "Die zwei Schichten, die niemand erklärt."
suche: "„permission denied“ in Supabase? Meist fehlt ein GRANT. Wie Row Level Security und GRANTs zusammenspielen und welche drei Rollen man prüfen muss."
datum: 2026-06-02
minuten: 2
---

Ich habe Stunden damit verbracht, einen einzigen Fehler zu debuggen: `permission denied for table thoughts`. Die Fehlermeldung war klar. Die Ursache war es nicht.

Das Problem: Supabase hat nicht eine, sondern **zwei** unabhängige Berechtigungsschichten — und beide müssen stimmen.

## Schicht 1: Row Level Security (RLS)

RLS ist das, worüber alle reden. Du aktivierst es auf einer Tabelle, definierst Policies — wer darf welche Zeilen lesen oder schreiben. Das ist die sichtbare, dokumentierte Schicht.

```
CREATE POLICY "thoughts_public_read"
  ON thoughts FOR SELECT
  TO anon, authenticated
  USING (status = 'published');
```

Sieht gut aus. Funktioniert trotzdem nicht. Warum?

## Schicht 2: Table-Level GRANTs

Darüber spricht niemand — aber unter RLS liegt eine zweite Schicht: die klassischen PostgreSQL-GRANTs. Diese entscheiden, ob eine Rolle die Tabelle überhaupt *sehen* darf. Ohne GRANT hilft die beste RLS-Policy nichts.

Was mich kalt erwischt hat: Supabase hat **drei verschiedene Rollen**, die alle separate GRANTs brauchen:

| Rolle | Wofür | GRANT |
| --- | --- | --- |
| `anon` | Portfolio liest veröffentlichte Posts | `SELECT` |
| `authenticated` | Admin Panel liest und schreibt | `SELECT, INSERT, UPDATE, DELETE` |
| `service_role` | Build-Script liest alle Posts | `ALL` |

Der entscheidende Fehler war `service_role`. Das Build-Script, das meine Blog-Posts generiert, nutzt den Service-Role-Key — und der hatte keinen GRANT. Admin Panel? Hat funktioniert. Portfolio? Hat funktioniert. Aber `node scripts/build-thoughts.mjs` schlug fehl.

## Die vollständige Lösung

```
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT                         ON thoughts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON thoughts TO authenticated;
GRANT ALL                            ON thoughts TO service_role;
```

Plus die RLS-Policies obendrauf. Immer beides zusammen.

## Die Regel

Bei jedem `permission denied`-Fehler in Supabase: erst GRANTs prüfen, dann RLS. Beide Schichten, alle Rollen. Das steht so nirgends in der offiziellen Dokumentation — deshalb steht es jetzt hier.
