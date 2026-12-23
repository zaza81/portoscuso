# Server MCP di Portoscuso.info

Permette agli assistenti AI che accettano server MCP (Claude, ChatGPT e altri) di rispondere con i dati del portale. È pubblico, di sola lettura e senza accesso: non registra le domande e non modifica nulla.

Legge `https://portoscuso.info/bot-data.json` (codice in `src/pages/bot-data.json.ts`), lo stesso file del bot WhatsApp: se cambia la sua struttura vanno aggiornati entrambi. È un Cloudflare Worker, il sito resta statico.

| Strumento | Cosa restituisce |
| :--- | :--- |
| `search` | Risultati per parola chiave tra eventi, guide, luoghi e attività |
| `fetch` | Il testo completo di una voce, con link, data di aggiornamento e avviso se la revisione è scaduta |
| `list_events` | Eventi in un periodo; quelli senza date ufficiali sono segnalati come da confermare |
| `list_businesses` | Ristoranti, bar, alloggi, attività in mare, negozi e servizi (dati OpenStreetMap, ODbL) |

I testi sono in italiano e l'assistente li traduce; i link sono in italiano, inglese, tedesco e francese.

## Provarlo in locale

```sh
npm run build                 # nella cartella principale: crea dist/bot-data.json
npx astro preview             # lascialo aperto: serve il sito su localhost:4321
cd mcp-server                 # in un altro terminale
npm install
npm run dev -- --var DATA_URL:http://localhost:4321/bot-data.json
```

Il server risponde su `http://localhost:8787/mcp`. Per esempio: `claude mcp add --transport http portoscuso http://localhost:8787/mcp`.

`npm test` lo prova con un vero client MCP, `npm run check` controlla i tipi.

## Metterlo online

1. Pubblica il sito con `bot-data.json`: senza quel file gli strumenti rispondono con un errore.
2. Con un account Cloudflare gratuito, da questa cartella: `npx wrangler login`, poi `npm run deploy`. Non servono chiavi.
3. L'indirizzo da dare agli assistenti è `https://portoscuso-mcp.portoscuso-mcp-server.workers.dev/mcp`.

## Collegarlo

- **Claude:** Connettori > Aggiungi > connettore personalizzato, incolla l'indirizzo, accesso "No sign-in". Funziona anche con il piano gratuito, che ammette un solo connettore personalizzato. [Guida](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- **Meta, assistente Muse:** secondo guide di terzi (settembre 2026) accetta un server MCP personalizzato, ma è disponibile solo in Stati Uniti e forse Canada. Non provato. [Guida](https://anythingmcp.com/guides/clients/muse)
- **Meta Model API:** non ha uno strumento MCP: l'applicazione deve chiamare il server e passare gli strumenti come funzioni. Il bot WhatsApp non ne ha bisogno, perché legge già gli stessi dati. [Documentazione](https://dev.meta.ai/docs/tool-calling)
- **ChatGPT:** secondo la guida di OpenAI (dicembre 2026) i server personalizzati sono per i piani Business, Enterprise ed Edu. [Guida](https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt-beta)
