# Portoscuso — Portale Turistico e Civico No-Profit

Portale web statico, mobile-first e multilingua (**IT + EN + DE + FR**, estensibile ad altre lingue) dedicato a **Portoscuso (Sulcis, Sardegna)**, progettato per costi quasi nulli (solo dominio) e bassissima manutenzione.

## Sezioni principali (in ordine di priorità)
1. **Eventi** (`/it/eventi/`, `/en/events/`, `/de/veranstaltungen/`) — pagine dedicate con orari, posizione GPS, download `.ics`, uscita automatica dagli elenchi dopo la data (`INV-1`), con la pagina che resta online come «Evento concluso», import notturno da Google Calendar/iCal di **Pro Loco** e **Comune** e pagina «Segnala un evento» per le associazioni locali.
2. **Attività** (`/it/attivita/`, `/en/activities/`, `/de/erleben/`) — elenco imparziale e ricercabile di bar, ristoranti, ospitalità, mare/sport e servizi sincronizzato da **OpenStreetMap (ODbL)**. Aggiunte e correzioni arrivano via email: le correzioni verificate vanno in `src/data/business-corrections.json`, le attività nuove in `src/data/local-activities.json`.
3. **Guida e Storia** (`/it/guida-storia/`, `/en/guide-history/`, `/de/ort-geschichte/`) — schede fotografiche ottimizzate WebP con coordinate GPS reali (*Torre Spagnola*, *Tonnara Su Pranu*, *Portopaglietto*, *La Caletta*, *Capo Altano*, *Villa Su Marchesu*).
4. **Informazioni** (`/it/informazioni/`, `/en/information/`, `/de/informationen/`) — hub pratico per i visitatori: *Come arrivare*, *Raccolta Differenziata COSIR & Eco-Centro Sa Piramide*, *Numeri utili ufficiali*, *Regole spiagge e traghetti per Carloforte* e *Parcheggi*.

---

## Avvio in locale

```sh
npm install
npm run dev
```

Apri `http://localhost:4321` nel browser.

## Comandi principali

```sh
npm test            # Test unitari (scadenza eventi, parser iCal, ordinamento imparziale OSM)
npm run build       # Typecheck Astro + build statica + health-report.json
npm run sync:events # Importa i feed iCal dei Top Account configurati in src/data/entities.json
npm run sync:osm    # Aggiorna src/data/generated/osm-businesses.json da OpenStreetMap Overpass
```

## Lingue e traduzioni
- Italiano e inglese degli eventi e delle attività stanno nei file dati (`titleIt` / `titleEn` …); le altre lingue stanno in `src/data/translations/`. Se manca una traduzione il sito mostra l'inglese.
- Ogni pagina tradotta in `src/content/*/<lingua>/` indica in `translationSlug` il nome del file italiano corrispondente.
- `npm test` segnala i testi mancanti. Quando aggiungi un evento, una scheda o una guida, aggiungi anche le versioni tedesca e francese.

## Collegare i Top Account (Pro Loco & Comune)
1. Segui la guida per i referenti (cartella di lavoro locale, non pubblicata) per ottenere l'URL pubblico `.ics` del Google Calendar di Pro Loco e Comune.
2. Inserisci gli URL in `src/data/entities.json` nel campo `icalUrl`.
3. Il workflow `.github/workflows/ci-and-sync.yml` sincronizza gli eventi automaticamente ogni notte.

## Pubblicazione su GitHub Pages
1. Ogni push su `main` esegue test e build e pubblica il sito con `.github/workflows/ci-and-sync.yml`. Lo stesso accade ogni notte, così gli eventi conclusi spariscono da soli.
2. In `src/data/site.json`, `url` è l'indirizzo pubblico completo. Con un dominio proprio basta cambiarlo lì: link, canonical, sitemap e anteprime si adeguano.
3. Nello stesso file, `gaMeasurementId` attiva Google Analytics 4: nulla viene caricato prima che il visitatore accetti. Vuoto = nessun banner e nessun cookie.
4. L'editor **Sveltia CMS** è su `/admin/` e usa il repository indicato in `public/admin/config.yml`.

## Da aggiornare a scadenza
- **Orari dei traghetti** (guida «Regole Spiagge, Porti e Traghetti», in tutte le lingue): quelli attuali valgono fino al 30 giugno 2027.
- **Domande frequenti** (in tutte le lingue): ripete orari e prezzi dei traghetti e giorni della differenziata, quindi va corretta insieme alle altre guide.
- **Calendario della differenziata**: valido fino a gennaio 2027.
