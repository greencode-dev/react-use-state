# React Use State Exercise

Questo progetto è un semplice esercizio di React che mostra l'uso dello stato (`useState`) per gestire la selezione di un linguaggio del web.

## Struttura

- `src/App.jsx` - componente principale che gestisce lo stato `selectedLang` e rende la lista di pulsanti e il dettaglio.
- `src/components/LanguageButton.jsx` - componente riutilizzabile per i pulsanti dei linguaggi.
- `src/components/LanguageDetail.jsx` - componente che visualizza il titolo e la descrizione del linguaggio selezionato.
- `data/languages.js` - array di oggetti contenente i linguaggi e la relativa descrizione.
- `src/index.css` - foglio di stile con stili base e layout.

## Funzionamento

1. All'avvio l'app mostra una serie di bottoni con i titoli dei linguaggi definiti in `languages.js`.
2. Lo stato `selectedLang` (inizialmente `null`) tiene traccia del linguaggio selezionato.
3. Cliccando un bottone si aggiorna lo stato e la card sottostante mostra il titolo e la descrizione corrispondenti.
4. Se nessun linguaggio è selezionato viene mostrato il messaggio "Nessun linguaggio selezionato".
5. Il bottone corrispondente al linguaggio attivo viene evidenziato con un colore diverso.

## Setup

```bash
npm install
npm run dev
```

L'app verrà servita da Vite (solitamente su `http://localhost:5173`).

## Bonus già implementati

- Messaggio quando nessun linguaggio è selezionato.
- Bottone selezionato con stile diverso.
- Componenti separati per pulsanti e dettaglio.

## ESLint

La configurazione ESLint è inclusa nel file `eslint.config.js`. Per disabilitare il warning `no-eval`, la regola è impostata su `off`.

## Personalizzazioni

Puoi aggiungere, rimuovere o modificare i linguaggi nella lista `data/languages.js` per testare il comportamento dell'app.

---

Questo repository è pensato per chi sta imparando React e vuole esercitarsi con lo stato e la composizione di componenti.
