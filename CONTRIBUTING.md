# Contribuire ad AXSends

AXSends è un workspace self-hosted per il dropshipping: ricerca prodotti,
generazione di contenuti con AI, landing page e pubblicazione sui social. Il
codice è Next.js (App Router) + TypeScript + Supabase.

## Requisiti

- Node.js **>= 18.17**
- npm
- (opzionale) un progetto Supabase se vuoi provare login, catalogo e ordini
- (opzionale) le chiavi dei provider AI che vuoi usare — l'app parte anche senza

## Setup

```bash
git clone https://github.com/nottra-dev/axsends.git
cd axsends
npm ci
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev
```

- `http://localhost:3000` — landing pubblica
- `http://localhost:3000/app` — dashboard
- `http://localhost:3000/login` — accesso (richiede Supabase configurato)

Senza chiavi l'app mostra gli stati vuoti e le API AI rispondono `503` con il
nome della variabile mancante: non viene inventato nessun contenuto.

## Prima di aprire una pull request

```bash
npm run check     # tsc -p tsconfig.checks.json + test dei sottotitoli
npm run build     # build di produzione
```

Entrambi devono uscire con codice `0`. Se un controllo fallisce si corregge la
causa: non si disattiva il test.

## Stile

- TypeScript ovunque; niente `any` per evitare un errore di tipo.
- Le chiavi restano **server-side**: nel browser finiscono solo le due
  variabili `NEXT_PUBLIC_*` di Supabase.
- Ogni nuova rotta API valida l'input e risponde con un errore esplicito
  (`400`, `401`, `503`) invece di restituire dati finti.
- I testi dell'interfaccia sono in italiano; i commenti spiegano il *perché*.
- Nessun segreto nei file versionati: `.env.local` è ignorato da Git.

## Pull request

- Un branch per modifica (`feat/tts-elevenlabs`, `fix/cron-auth`).
- Commit nel formato `tipo(area): frase`.
- Descrivi cosa cambia, come l'hai provato e quali variabili d'ambiente servono.
- La CI (`.github/workflows/ci.yml`) deve essere verde.

## Segnalare un problema

Apri una issue descrivendo cosa ti aspettavi, cosa è successo e i passaggi per
riprodurlo. Per una vulnerabilità non aprire una issue pubblica: scrivi a
`admin@nottra.is-a.dev`.

## Licenza

Contribuendo accetti che la modifica sia distribuita con la licenza [MIT](LICENSE).
