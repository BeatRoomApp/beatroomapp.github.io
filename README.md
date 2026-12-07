# Sito investitori BeatRoom

Sito statico di una sola pagina per i potenziali investitori di BeatRoom, pubblicato con GitHub Pages su **https://beatroomapp.github.io/**.

Non serve installare nulla e non c'è nessun passaggio di "build": i file di questa cartella sono esattamente quelli che vanno online.

## Cosa c'è nella cartella

| File o cartella | A cosa serve |
|---|---|
| `index.html` | La pagina principale, con **tutti i testi** del sito |
| `privacy.html` | L'informativa privacy (bozza da far verificare) |
| `assets/css/style.css` | Colori, font, spazi e layout |
| `assets/js/main.js` | Video, invio del form e **chiave Web3Forms** |
| `assets/img/` | Logo, icone del browser e immagine di anteprima del link |
| `assets/fonts/` | Il font Archivo e la sua licenza (OFL) |
| `README.md` | Queste istruzioni |

---

## 1. Pubblicare il sito (la prima volta)

1. Vai su [github.com](https://github.com) e accedi con l'account **BeatRoomApp**.
2. In alto a destra clicca **+** → **New repository**.
3. In **Repository name** scrivi esattamente `beatroomapp.github.io` (tutto minuscolo, senza spazi).
4. Scegli **Public**. Lascia **senza** spunta "Add a README file" e le altre opzioni.
5. Clicca **Create repository**.
6. Nella pagina del repository vuoto clicca il link **uploading an existing file**
   (se il repository ha già dei file, usa invece **Add file** → **Upload files**).
7. Sul PC apri la cartella `beatroomapp.github.io`, premi **Ctrl+A** per selezionare tutto il suo **contenuto**
   (`index.html`, `privacy.html`, `README.md` e la cartella `assets`) e **trascinalo** nella pagina di GitHub.
   - Non trascinare la cartella `beatroomapp.github.io` stessa: `index.html` deve finire nella radice del repository.
   - Usa Chrome o Edge: trascinando la cartella `assets` vengono caricate anche le sue sottocartelle.
8. Attendi che l'elenco dei file sia completo, poi in basso clicca **Commit changes**.
9. Controlla che nella pagina principale del repository si vedano `index.html`, `privacy.html`, `README.md` e la cartella `assets`.
10. Vai su **Settings** → **Pages** (nel menu a sinistra) e verifica:
    - **Source**: `Deploy from a branch`
    - **Branch**: `main` e cartella `/ (root)` → **Save**
11. Aspetta qualche minuto (l'avanzamento si vede nella scheda **Actions**) e apri **https://beatroomapp.github.io**.

> Se all'indirizzo vedi il testo di questo README invece del sito, `index.html` non è nella radice:
> elimina i file e ricaricali seguendo il punto 7.

---

## 2. Aggiornare il sito

**Piccole modifiche di testo (il modo più semplice):**

1. Su GitHub apri il file da cambiare (per esempio `index.html`).
2. Clicca l'icona della **matita** (Edit this file) in alto a destra.
3. Modifica il testo, poi clicca **Commit changes…** → **Commit changes**.

**Sostituire file modificati sul PC:**

1. Nel repository clicca **Add file** → **Upload files**.
2. Trascina i file modificati. Un file con lo stesso nome **sostituisce** quello vecchio.
   - `index.html`, `privacy.html` e `README.md` si trascinano direttamente.
   - Per un file dentro `assets` (per esempio `assets/js/main.js`) entra prima nella cartella giusta su GitHub
     (`assets` → `js`) e carica il file lì, oppure trascina di nuovo l'intera cartella `assets`.
3. Clicca **Commit changes**.

Dopo ogni modifica aspetta 1–2 minuti e ricarica la pagina con **Ctrl+F5** (per evitare la versione in cache).

Per **eliminare** un file: aprilo su GitHub → menu **…** in alto a destra → **Delete file** → **Commit changes**.

---

## 3. Chiave Web3Forms, testi ed email

### La chiave Web3Forms

La chiave è **già inserita** in `assets/js/main.js`. Dopo la pubblicazione, prova il form sul sito e controlla la casella che hai registrato su Web3Forms (guarda anche nello spam).

Per **cambiarla** (per esempio se crei una nuova chiave):

1. Vai su [web3forms.com](https://web3forms.com), inserisci l'indirizzo che deve ricevere i messaggi e crea la **Access Key**: arriva via email.
2. Apri `assets/js/main.js` (su GitHub con la matita, oppure sul PC con Blocco note).
3. Verso l'inizio del file trovi il blocco segnato con `>>> CHIAVE WEB3FORMS <<<` e questa riga:

   ```js
   var WEB3FORMS_ACCESS_KEY = "593ec1b5-c27c-4b68-8b37-f3402198eb8c";
   ```

4. Sostituisci il codice tra le virgolette con la nuova chiave, **lasciando le virgolette**. Salva (o **Commit changes**).
5. Prova il form sul sito pubblicato.

Se la riga resta vuota (`""`), il form non invia nulla e mostra un messaggio con l'indirizzo email da usare al suo posto.

La chiave si vede nel codice del sito: è normale, Web3Forms funziona così. La chiave permette solo di inviare messaggi alla vostra casella.

### Cambiare i testi

Tutti i testi del sito sono in **`index.html`**, compresi i messaggi d'errore e di conferma del form.
Ogni testo è preceduto da un commento che inizia con `TESTO:`. Per trovarli apri il file e cerca `TESTO:` (**Ctrl+F**).

| Cosa vuoi cambiare | Dove si trova in `index.html` |
|---|---|
| Titolo della scheda e descrizione | `<title>` e `<meta name="description">` in alto |
| Anteprima del link (WhatsApp, LinkedIn) | Le righe `og:` e `twitter:` in alto |
| Titolo principale | Dentro `<h1>`: ogni `<span class="riga">` è una riga su schermo grande |
| Pulsante "Attiva l'audio" | Dentro `<button class="audio-btn">` |
| Titolo e sottotitolo della sezione investimento | `<h2 …>` e `<p class="lead">` |
| Etichette dei campi | I tag `<label>` |
| Voci del menu Profilo | Le righe `<option>` |
| Messaggi d'errore dei campi | Gli attributi `data-msg-required` (campo vuoto) e `data-msg-invalid` (formato sbagliato) |
| Errore d'invio | Dentro `<template id="testo-errore-invio">` |
| Conferma dopo l'invio | `<p class="success-text">` |
| Footer | In fondo al file, dentro `<footer>` |

Regole per non rompere nulla:

- cambia solo il testo **fra** i tag, senza toccare `<`, `>`, le virgolette e i nomi come `class="…"`;
- negli attributi (per esempio `data-msg-required="…"`) non usare le virgolette doppie `"` dentro al testo;
- se usi Blocco note, salva con codifica **UTF-8** (è quella predefinita), così le lettere accentate restano corrette.

I testi dell'informativa sono in `privacy.html`.

> Dopo aver cambiato l'anteprima del link, WhatsApp e LinkedIn possono continuare a mostrare quella vecchia per qualche giorno.
> Su LinkedIn puoi aggiornarla con il [Post Inspector](https://www.linkedin.com/post-inspector/).

### Cambiare l'indirizzo email

L'indirizzo `beatroomapp@gmail.com` compare in più punti: in `index.html` (footer e messaggio d'errore) e in `privacy.html`.
Apri ogni file e usa **Sostituisci** (Ctrl+H in Blocco note) per cambiarlo ovunque.

L'indirizzo che **riceve** i messaggi del form si decide su Web3Forms: per cambiarlo crea una nuova chiave con il nuovo indirizzo e aggiornala in `main.js`.

### Cambiare il video

1. In `assets/js/main.js` cambia `YOUTUBE_VIDEO_ID` con l'ID del nuovo video (la parte finale del link `https://youtu.be/ID`).
2. In `index.html` aggiorna anche il link "Guarda il video su YouTube" (cerca `youtube.com/watch`).

---

## 4. Collegare un dominio personalizzato (in futuro)

Per esempio `www.beatroom.it` al posto di `beatroomapp.github.io`.

1. **Acquista il dominio** presso un registrar (Aruba, Register.it, OVH, Namecheap…).
2. Su GitHub, nel repository: **Settings** → **Pages** → **Custom domain** → scrivi `www.tuodominio.it` → **Save**.
   GitHub aggiunge da solo un file `CNAME` al repository: non cancellarlo.
3. Nel pannello DNS del registrar crea questi record:
   - per `www`: un record **CNAME** che punta a `beatroomapp.github.io`;
   - per il dominio senza `www` (facoltativo): quattro record **A** con gli indirizzi
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Aspetta che i DNS si aggiornino (da pochi minuti fino a 24–48 ore), poi in **Settings** → **Pages** attiva **Enforce HTTPS**.
5. Consigliato: verifica il dominio nelle impostazioni dell'account GitHub (**Settings** → **Pages** → **Add a domain**), così nessun altro può usarlo su GitHub Pages.
6. In `index.html` aggiorna gli indirizzi assoluti delle righe `og:url`, `og:image` e `twitter:image` con il nuovo dominio.

La documentazione ufficiale è su [docs.github.com → GitHub Pages → Custom domains](https://docs.github.com/it/pages/configuring-a-custom-domain-for-your-github-pages-site).

---

## Note utili

- **Motori di ricerca.** Il sito ha `<meta name="robots" content="noindex">` in `index.html` e `privacy.html`, quindi non compare su Google. Quando vorrete renderlo trovabile, cancellate quella riga dai due file.
- **Informativa privacy.** È una **bozza**: fatela verificare prima dell'uso definitivo (in cima a `privacy.html` c'è l'elenco dei punti da controllare).
- **Video e "riduci movimento".** Il video parte da solo, senza audio, quando è visibile. Chi ha attivato nel telefono o nel computer l'opzione di accessibilità "riduci movimento" non lo vede partire da solo: lo avvia con "Attiva l'audio" o con il tasto play.
- **Questo README** viene pubblicato anche lui (all'indirizzo `/README`). Non contiene dati riservati, ma se preferite potete non caricarlo.
- **Vedere il sito sul PC.** Il doppio clic su `index.html` apre la pagina, ma il video YouTube può non funzionare. Per una prova completa serve un piccolo server locale: in Windows apri PowerShell nella cartella del sito e scrivi `python -m http.server 8000`, poi apri `http://localhost:8000`.
- **Font.** Archivo è distribuito con licenza SIL Open Font License (`assets/fonts/OFL.txt`).
