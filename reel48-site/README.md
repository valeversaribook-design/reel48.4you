# Reel48 — Sito one-page

Landing page statica, mobile-first, in italiano. Niente carrello, niente form: tutte le CTA portano direttamente a Instagram, X o email.

## Struttura file

```
reel48-site/
├── index.html        Pagina principale
├── styles.css        Tutto lo stile
├── script.js         Wiring CTA, cookie banner, reveal-on-scroll
├── config.js         ← MODIFICA QUI link social e email
├── privacy.html
├── termini.html
├── video/            ← QUI metti i 6 reel demo (vedi sotto)
│   └── README.txt
└── assets/
    ├── favicon.svg
    └── og-image.svg
```

## 1) Prima cosa da fare: apri `config.js`

I valori sono già impostati con i tuoi handle reali:

- `instagram` → `https://www.instagram.com/reel48.4you/`
- `twitter` → `https://x.com/reel48h4you`
- `email` → `reel48.4you@gmail.com`

Cose da fare:

- **TikTok**: appena hai l'handle, sostituisci `"#"` con il link al profilo (es. `https://tiktok.com/@reel48.4you`)
- **Instagram DM-direct (opzionale, ma consigliato)**: cambia il link Instagram in `https://ig.me/m/reel48.4you` → su mobile apre **direttamente la chat DM** invece del profilo. Converte molto di più. Su desktop fa fallback al profilo automaticamente.

## 2) Deploy

### Opzione A — Vercel (consigliata)
1. Crea repo GitHub e fai push di questa cartella
2. Vai su **vercel.com** → New Project → importa il repo
3. Deploy. Fatto.
4. Per dominio custom (`reel48.studio`): Settings → Domains → aggiungi

### Opzione B — Netlify
1. Trascina la cartella `reel48-site` su **netlify.com/drop**
2. Sito online in 10 secondi
3. Settings → Domain management per il dominio custom

### Opzione C — Hosting tradizionale via FTP
Carica tutti i file via FTP nella root del dominio. Nessun build step richiesto.

## 3) Personalizzazioni rapide

- **Cambia colore accento**: in `styles.css` cerca `--accent: #e8ff3a` e cambialo (es. ciano `#22e0d6`)
- **Cambia prezzi**: in `index.html` cerca `€120`, `€299`, `€390`
- **Aggiungi GA / Meta Pixel**: incolla gli script nel `<head>` di `index.html` dove segnalato col commento. Lo snippet va attivato solo quando l'utente accetta i cookie — la logica è già pronta in `script.js` (cerca `cookieAccept`).

## 4) Aggiungere i reel demo

I percorsi dei 6 video sono già **cablati nell'HTML**. Tu devi solo droppare il file nella cartella `video/` con il nome esatto:

| Categoria | Nome file atteso |
|---|---|
| Ristorante | `video/Ristorante.mp4` |
| Palestra | `video/Palestra.mp4` |
| Lancio prodotto | `video/Lancio-Prodotto.mp4` |
| Beauty | `video/Beauty.mp4` |
| Bar | `video/Bar.mp4` |
| E-Commerce | `video/E-Commerce.mp4` |
| Esempio "Prima/Dopo" | `video/Esempio.mp4` |

**4 foto "Prima"** (sezione *Da profilo statico a reel che vende*): mettile in `assets/` con nomi `prima-1.jpg`, `prima-2.jpg`, `prima-3.jpg`, `prima-4.jpg` — formato quadrato 600×600 px, max 150 KB ciascuna.

**Poster opzionali** (immagine ferma prima del caricamento): per ogni video puoi aggiungere un `.jpg` con lo stesso nome (es. `video/Ristorante.jpg`). Se manca, il sito mostra lo sfondo colorato di default.

**Fallback intelligente**: se uno o più file MP4 mancano ancora, al loro posto resta visibile il placeholder colorato con la label. Il sito è sempre presentabile. Carichi i video uno alla volta man mano che li produci.

**Specifiche tecniche**:
- Formato: MP4 (H.264 + AAC), verticale 1080×1920
- Durata: 10-15 secondi
- Peso: 3-6 MB ciascuno (mai sopra 10 MB)
- Se ti esce troppo pesante, comprimi con [handbrake.fr](https://handbrake.fr) o [freeconvert.com](https://freeconvert.com/video-compressor) — preset "Web optimized", bitrate target 2-3 Mbps

## 5) SEO / dominio

- Title, description e Open Graph sono già impostati
- Per Google Search Console: dopo il deploy, aggiungi il dominio e invia la sitemap
- Per generare una sitemap basta `https://reel48.studio/sitemap.xml` con dentro le 3 pagine (index, privacy, termini)

## Note tecniche

- Nessuna build, nessuna dipendenza npm: HTML/CSS/JS puro
- Font Google caricati con `preconnect` per partenza veloce
- Reveal-on-scroll con `IntersectionObserver` nativo (no librerie)
- Rispetta `prefers-reduced-motion`
- Cookie banner: rifiuta non-essenziali di default
