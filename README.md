# Spotify in Redux

Progetto finale dell'Epicode Front-End: una piccola versione di Spotify fatta con React, Redux Toolkit e l'API di Deezer.

## Versione scelta

Ho scelto di fare la **versione avanzata**. Quindi nel progetto c'è tutto quello che chiedevano: la parte base, quella intermedia e quella avanzata.

In più ho fatto una cosa extra: il **tema chiaro e scuro**, fatto con i React Context.

## Cosa fa

**Parte base**
- Layout con barra laterale (sotto i 936px diventa una barra in alto) e le pagine dentro `Outlet`
- Home con tre sezioni di brani: Rock Classics, Pop Culture e Prog Rock
- Campo di ricerca che porta a `/search?q=...` (parte con almeno 3 caratteri)
- Cuore su ogni brano per salvarlo tra i preferiti, e pagina Preferiti con il numero dei brani, la durata totale e il tasto "Svuota"

**Parte intermedia**
- I preferiti e i brani ascoltati restano salvati nel localStorage
- Numero dei preferiti accanto al link "Preferiti"
- Ordinamento dei risultati della ricerca: rilevanza, titolo o durata
- Pagina 404 per gli indirizzi che non esistono

**Parte avanzata**
- Player in basso con coda, brano precedente e successivo, passaggio automatico al brano dopo e "ripeti la coda"
- "Ascoltati di recente" nella home, aggiornato con `extraReducers` ogni volta che parte un brano
- "Riproduci tutti" nella pagina Preferiti
- Pagina artista (`/artista/:nome`) fatta con RTK Query
- Test con Vitest e Testing Library

**Extra**
- Tema chiaro e scuro con i React Context, che resta salvato nel localStorage

## Tecnologie

JavaScript (JSX), Vite, React, React Router, Redux Toolkit (con RTK Query), React Bootstrap, React Icons, Vitest e Testing Library.

## Chiave API

I brani arrivano dal proxy di Epicode per Deezer, non serve nessuna chiave. Se il proxy risponde con un errore di autorizzazione, si crea un file `.env` nella cartella principale.
Il file `.env` è già nel `.gitignore`, quindi la chiave non finisce su Git.