# Deploy di AXSends

Produzione: <https://axsends.vercel.app>. Il progetto Vercel è collegato al branch
`main`: ogni push pubblica una nuova build.

## Cosa serve, una volta sola

1. **Supabase** — crea il progetto, apri *SQL Editor*, esegui
   `supabase-schema.sql`, poi crea almeno un utente in *Authentication → Users*.
2. **Vercel** — nel progetto, *Settings → Environment Variables*, imposta almeno:

   | Variabile | Serve per |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | login, catalogo, ordini |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | login, catalogo, ordini |
   | `SUPABASE_SERVICE_ROLE_KEY` | cron e automazioni senza sessione (opzionale) |
   | `GROQ_API_KEY` / `OPENROUTER_API_KEY` / `GEMINI_API_KEY` | generazione testi (basta una) |
   | `CJ_EMAIL` + `CJ_API_KEY` | ricerca e import prodotti |
   | `CRON_SECRET` | autenticazione del cron `/api/monitor` |
   | `TIKTOK_ACCESS_TOKEN`, `YOUTUBE_ACCESS_TOKEN`, `IG_USER_ID` + `INSTAGRAM_ACCESS_TOKEN`, `FB_PAGE_ID` + `FACEBOOK_PAGE_ACCESS_TOKEN` | pubblicazione social |
   | `SENDGRID_API_KEY`, `CONTACT_NOTIFY_TO`, `CONTACT_NOTIFY_FROM` | notifica del form contatti |

   L'elenco completo con i commenti è in `.env.example`.
3. **Cron** — `vercel.json` pianifica `/api/monitor` alle 03:00 (piano Hobby:
   un'esecuzione al giorno). Deve trovare `CRON_SECRET`.

## Rilasciare

```bash
git switch main
git pull
npm ci
npm run check      # TypeScript + test dei sottotitoli
npm run build
git commit -am "fix(area): cosa cambia"
git push
```

Vercel costruisce e pubblica; il deploy è pronto quando lo stato è **Ready**.

## Verifica dopo il deploy

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://axsends.vercel.app/
curl -s -o /dev/null -w '%{http_code}\n' https://axsends.vercel.app/api/health
```

- `/` risponde `200` con la landing.
- `/api/health` elenca lo stato reale delle chiavi: quelle mancanti devono essere
  esattamente quelle che non hai impostato.
- `/login` mostra il form solo con Supabase configurato.
- `/app` senza sessione rimanda al login (o risponde `401` sulle API).

## Rollback

1. Vercel → progetto → **Deployments** → ultimo deploy buono → **Promote to
   Production** (o **Instant Rollback**). È immediato, non ricostruisce nulla.
2. Se il problema è nel codice: `git revert <sha>` e push, così la correzione
   resta nella storia.

## Se il build fallisce solo su Vercel

- Controlla di aver impostato le due variabili `NEXT_PUBLIC_*` nel progetto
  (senza, la build non fallisce ma l'app non funziona).
- Verifica la versione di Node del progetto: `package.json` richiede `>=18.17`,
  Vercel usa Node 20/22.
- Riproduci in locale con `npm ci && npm run build`: se qui passa, la differenza
  è nell'ambiente (variabili o cache), non nel codice.
