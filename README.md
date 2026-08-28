# 🎬 Serie Finder

Applicazione web per cercare serie TV tramite API esterna, con paginazione lato client e possibilità di salvare le serie preferite in locale.

## Demo

![Serie Finder screenshot](screenshot.png)


## Funzionalità

- 🔍 Ricerca serie TV per nome tramite [TVMaze API](https://www.tvmaze.com/api)
- 🖼️ Visualizzazione risultati in una griglia responsive
- ➕ Paginazione lato client ("Carica altri") con scroll automatico verso i nuovi risultati
- 📖 Vista dettaglio con trama, generi e valutazione media
- ❤️ Salvataggio serie preferite (toggle aggiungi/rimuovi) con persistenza in `localStorage`
- ⚠️ Gestione degli stati vuoti (nessun risultato trovato, nessun preferito salvato)

## Stack tecnico

- **HTML5 / CSS3** — layout responsive con CSS Grid e Flexbox, custom properties per il design system
- **JavaScript (vanilla)** — nessun framework, per dimostrare padronanza del DOM e delle API native del browser
- **Fetch API** — chiamate asincrone (`async`/`await`) verso TVMaze
- **localStorage** — persistenza lato client dei preferiti, senza bisogno di un backend

## Struttura del progetto

```
serie-finder/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── api.js         # chiamata fetch verso TVMaze
│   ├── ui.js           # creazione e rendering degli elementi DOM, paginazione
│   ├── favorites.js    # logica di lettura/scrittura dei preferiti su localStorage
│   └── main.js         # entry point: event listener e orchestrazione
└── README.md
```

Il codice è organizzato per responsabilità: `api.js` si occupa solo di recupero dati, `ui.js` solo di rendering, `favorites.js` solo di persistenza. `main.js` collega i pezzi tra loro tramite gli event listener.

## Scelte di design

Il tema visivo richiama l'estetica di una sala cinema: sfondo scuro, accento rosso acceso, tipografia condensata in stile locandina per i titoli (Bebas Neue) abbinata a un sans-serif pulito per il testo (Inter).

## Note tecniche

- I dati nella risposta di ricerca di TVMaze sono annidati dentro il campo `show` di ogni elemento dell'array (`elemento.show.name`, `elemento.show.image`, ecc.).
- L'endpoint di ricerca di TVMaze limita i risultati a un massimo di 10 per query: la logica di paginazione è comunque generica e scala automaticamente se la fonte dati ne restituisse di più.
- La trama (`summary`) arriva dall'API già formattata con tag HTML: viene ripulita in JavaScript prima di essere inserita nel DOM, per un troncamento del testo coerente nelle card.

## Come avviarlo in locale

1. Clona la repository
2. Apri `index.html` nel browser

Non è richiesta alcuna build o installazione di dipendenze: è un progetto interamente statico.

## Possibili sviluppi futuri

- Filtro per genere
- Stato di caricamento durante la ricerca
- Pulsante per tornare alla vista risultati direttamente dal dettaglio
