# Design del portfolio

Il portfolio deve permettere a chi assume o valuta una collaborazione di capire in pochi secondi che cosa costruisce Zyril, vedere esempi concreti e trovare un contatto. Da Linear riprendiamo la precisione degli allineamenti, da Vercel la chiarezza dei contorni e da Stripe la gerarchia tra titoli, testo e dettagli. L'identità resta quella di un portfolio personale.

## Struttura attuale

- React 19, TypeScript e Vite. `src/App.tsx` compone un'unica pagina con navigazione ad ancore, tema chiaro e scuro e dati locali in `src/portfolio.ts`.
- `src/main.tsx` carica `src/index.css`, che contiene token, stili dei componenti e breakpoint. Tailwind 4 è presente con `@tailwindcss/postcss`. `tailwind.config.js` dichiara i percorsi dei contenuti e ha `theme.extend` e `plugins` vuoti. Gli stili effettivi usano classi CSS semantiche e variabili CSS. Il progetto non ha primitive shadcn/ui.
- `Hero` presenta il profilo e l'accesso ai progetti. `Experience` include `EngineeringFocus` e la formazione. `Projects` distingue i progetti illustrati dagli altri e offre filtri locali. `About` raccoglie gli interessi. `NavBar` segue l'ordine delle sezioni e gestisce il punto attivo. Framer Motion e CSS gestiscono le animazioni.

## Palette

Mantieni i valori dei temi attuali come base. I neutri caldi dominano la pagina, con un solo accento funzionale per tema. Usa l'accento per l'azione primaria, il filtro selezionato, i link rilevanti e il focus. Mantieni i titoli interamente nel colore del testo nelle nuove composizioni.

| Token CSS | Chiaro | Scuro | Uso |
| --- | --- | --- | --- |
| `--background` | `#F6F2E9` | `#201E1A` | Sfondo della pagina |
| `--surface` | `#FFFCF5` | `#282521` | Superfici da distinguere dallo sfondo |
| `--surface-raised` | `#EEE8DD` | `#322E29` | Bande di sezione, tag e superfici di supporto |
| `--text` | `#26221E` | `#F6EEE1` | Testo principale e titoli |
| `--muted` | `#625A51` | `#C7BAAB` | Descrizioni e metadati |
| `--line` | `#D8CFC0` | `#494139` | Divisori e bordi decorativi |
| `--accent` | `#A43726` | `#F4A389` | Azione primaria e anello di focus |
| `--accent-ink` | `#FFF7EC` | `#2D1C16` | Testo sopra l'accento |
| `--accent-soft` | `#F1DED3` | `#462E25` | Fondo attenuato per stati selezionati |

Centralizza i token in `src/index.css`. Escludi gradienti viola o blu generici e bagliori decorativi. Riserva eventuali colori aggiuntivi alle anteprime dei progetti o a stati con significato. Verifica in entrambi i temi almeno 4,5:1 per il testo normale, 3:1 per il testo grande e 3:1 per contorni e indicatori necessari a riconoscere un controllo. `--line` serve ai divisori. Usa un token con contrasto misurato per un bordo funzionale.

## Tipografia

La coppia di riferimento per futuri interventi è **Instrument Serif** per il nome e i titoli di sezione, con Georgia come fallback, e **DM Sans** per testo, navigazione, pulsanti e metadati, con `system-ui` come fallback. Inter, Roboto e Space Grotesk sono esclusi come font primari. Usa il serif per la gerarchia editoriale e il sans per la lettura e l'interazione. Se introduci i font, limita i pesi a quelli effettivamente usati e usa `font-display: swap`.

| Ruolo | Dimensione | Interlinea | Peso |
| --- | --- | --- | --- |
| H1, nome | 56–136 px | 1,02 | 400 |
| H2, sezione | 32–56 px | 1,08 | 400 |
| H3, progetto o blocco | 20–28 px | 1,2 | 600 |
| Testo introduttivo | 18–22 px | 1,45 | 500 |
| Corpo | 16 px | 1,6 | 400 |
| Controlli | 14–16 px | 1,4 | 600 |
| Metadati | 13–14 px | 1,45 | 400–500 |

Usa una scala fluida in `rem` per H1 e H2 e mantieni un solo H1. Limita i paragrafi lunghi a circa 60–68 caratteri per riga. Lascia che i titoli vadano a capo con zoom o testi più lunghi.

## Spaziatura, bordi e composizione

- Usa la scala **4, 8, 12, 16, 24, 32, 48, 64, 96 px**, espressa in `rem`. Usa 8–12 px per elementi correlati, 16–24 px all'interno dei gruppi, 24–32 px tra gruppi e 48–64 px tra sezioni su desktop. Usa 32–48 px tra sezioni su mobile. Riserva 96 px alle aperture ampie dove serve.
- Allinea i contenuti al contenitore esistente da massimo 72 rem, con margini laterali da 16 px su mobile e 24–40 px su schermi più ampi. Passa a una colonna quando testo o controlli perdono spazio. I filtri devono poter andare a capo.
- Usa bordi da 1 px, raggio da 6 px per controlli e 8–12 px per superfici. Riserva gli angoli a pillola a tag e indicatori compatti. Usa un solo livello d'ombra, limitato alle superfici che devono avere più risalto.
- Mantieni il percorso **Introduzione → Esperienza e formazione → Selected work → Beyond the code → Contact**. Apri con il profilo testuale e riserva le interazioni illustrative ai progetti presentati. Usa la foto del lago solo nell'anteprima di Photo Cull. Riserva le card illustrate ai progetti che hanno un artefatto utile e usa righe con divisori per l'elenco secondario e gli interessi.

## Regole anti-AI-slop

- Evita serie di card identiche con icona, titolo e descrizione. Usa una lista, una timeline o un'anteprima quando quella struttura rende il contenuto più chiaro. Evita numeri decorativi, badge senza significato e testo che ripete il titolo.
- Usa superfici opache come impostazione di base. Limita `backdrop-filter` all'header sticky se serve a mantenere leggibile la navigazione. Evita l'effetto vetro su card, filtri e footer.
- Anima cambi di stato, icone e selezioni per rendere leggibile il feedback. Usa circa 120–200 ms per hover e pressione, 180–260 ms per i cambi di stato e fino a 450 ms per un ingresso singolo. Anima `transform` e `opacity` dove possibile. Con `prefers-reduced-motion` elimina spostamenti, parallax e scroll fluido. Mantieni visibili focus e stato attivo.
- Caricamento reale: mantieni lo spazio del contenuto, usa un messaggio o uno skeleton proporzionato all'attesa e annuncia lo stato quando serve. I filtri sui dati locali rispondono subito.
- Vuoto reale: se un filtro può dare zero risultati, mostra un messaggio contestuale e un modo per tornare a tutti i progetti. Se la raccolta è assente, nascondi i collegamenti alla sezione insieme alla sezione.
- Errore reale: spiega che cosa è fallito, conserva i dati già disponibili e offri un nuovo tentativo quando possibile. Non simulare stati di caricamento o errore sulle sezioni statiche.
- Conserva elementi HTML semantici, nomi accessibili e focus visibile. Comunica selezione ed errore anche tramite testo, forma o stato semantico. Punta a controlli di almeno 44 × 44 px.

## Verifica per futuri cambi UI

Esegui `npm run lint` e `npm run build`. Controlla almeno 320, 390, 768 e 1440 px, entrambi i temi, navigazione a tastiera, zoom al 200%, filtri, ancore e preferenza di movimento ridotto. Verifica che l'header non copra le destinazioni delle ancore e che il layout regga testi più lunghi e risultati filtrati.
