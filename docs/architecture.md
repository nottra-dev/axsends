# Architettura di AXSends

Workspace self-hosted per il dropshipping: Next.js (App Router) su Vercel,
Supabase come database e autenticazione, provider AI esterni opzionali.

## Struttura

```text
app/
├── page.tsx              # landing pubblica
├── login/                # accesso Supabase
├── app/                  # dashboard (ricerca, catalogo, ads, ordini, sito, ...)
│   └── website/          # generatore di landing page
└── api/                  # route handler (una cartella per endpoint)
components/               # UI riusabile (Sidebar, StatCard, ContactForm, ...)
lib/
├── ai.ts                 # catena provider testuali con fallback
├── cj.ts                 # CJ Dropshipping (prodotti, ordini)
├── supabaseClient.ts     # client browser (anon key)
├── supabaseAdmin.ts      # client server (service role, opzionale)
├── supabaseAuth.ts       # sessione e guardie
├── tts.ts · adRender.ts  # voce e composizione del video
├── hf.ts                 # immagini/video su Hugging Face e Pollinations
├── tiktok.ts · youtube.ts · instagram.ts · facebook.ts
├── rateLimit.ts          # limite per IP sugli endpoint pubblici
└── validations.ts        # schemi di input condivisi
proxy.ts                  # protezione delle pagine e delle API
supabase-schema.sql       # schema + policy RLS da eseguire in Supabase
tests/                    # test node:test (sottotitoli, TTS)
```

## Flusso di una richiesta AI

```text
Dashboard (browser)
   │  POST /api/generate-ad
   ▼
Route handler (server, Node runtime)
   ├─ sessione Supabase?  no → 401
   ├─ validazione input   errata → 400
   ├─ lib/ai.ts → Groq → OpenRouter → Gemini
   │     └─ per ogni provider: chiave primaria, poi la seconda
   └─ risposta JSON con script, storyboard, SRT/VTT, hashtag
```

Se nessun provider è configurato la risposta è `503` con il nome della variabile
da impostare. **Non esiste una modalità demo che inventa contenuti**: l'interfaccia
mostra lo stato vuoto.

## Dati

Supabase (PostgreSQL) con **Row Level Security**: le tabelle leggono e scrivono
solo per l'utente autenticato. Lo schema si crea una volta incollando
`supabase-schema.sql` nell'SQL Editor. La service role key è opzionale e serve
solo alle automazioni server-side senza sessione (cron, autopilot); senza quella
il resto funziona con il client autenticato.

Non c'è uno storage di file: i video e le immagini generati vengono restituiti al
browser e scaricati dall'utente.

## Job pianificato

`vercel.json` dichiara un cron giornaliero alle 03:00 su `/api/monitor`, che
aggiorna prezzi e disponibilità. L'endpoint accetta solo
`Authorization: Bearer <CRON_SECRET>` oppure una sessione valida: senza
`CRON_SECRET` in produzione il cron non è autenticabile e va configurato.

## Scelte e compromessi

| Scelta | Perché | Alternativa scartata |
|---|---|---|
| Next.js App Router | Route handler e pagine nello stesso progetto, deploy su Vercel senza server da gestire | Backend separato: due deploy e due configurazioni |
| Supabase | Postgres + auth + RLS senza scrivere un backend di autenticazione | Database locale: non accessibile da più dispositivi |
| Catena di provider AI con doppie chiavi | I piani gratuiti finiscono: la richiesta passa al provider successivo invece di fallire | Un solo provider: l'app si ferma a fine quota |
| Chiavi solo server-side | Nessuna chiave privata nel browser | Chiamate dirette dal client: chiavi esposte |
| Errori espliciti `503` | L'utente sa quale variabile manca | Risposte finte: nascondono la configurazione mancante |

## Debito tecnico noto

- I token social (TikTok, YouTube, Instagram, Facebook) sono salvati come
  variabili d'ambiente: non c'è un refresh automatico OAuth, quindi vanno
  rinnovati a mano alla scadenza.
- `lib/ai.ts` conosce i nomi dei modelli: quando un provider li ritira va
  aggiornata la lista (il fallback evita l'interruzione, non la manutenzione).
- Non ci sono test end-to-end sul browser: la copertura è su TypeScript e sulla
  generazione dei sottotitoli.
