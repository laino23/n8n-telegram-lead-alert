# Telegram Lead Alert – n8n

Avviso istantaneo su **Telegram** quando arriva un lead caldo (score ≥ 60).
Il commerciale lo vede sul telefono in pochi secondi, con tutti i contatti già pronti.

## Cosa fa

```
Webhook (POST lead) ─┐
                     ├→ Filtra + Formatta → Invia su Telegram
Avvio manuale (test) ┘
```

- **Filtro:** passa solo chi ha score ≥ 60 (🔥 se ≥ 80, ⭐ altrimenti)
- **Niente spam:** lo stesso lead non viene notificato due volte in 24 ore (memoria del workflow)
- **Messaggio pulito:** HTML Telegram con città, settore, motivi dello score, sito, email, telefono e fonte
- **Input flessibile:** il webhook accetta un lead singolo o un array

## Esempio di messaggio

```
⭐ Lead caldo: Ceramiche Sole — score 65
📍 Sassuolo · ceramica
✅ sito, settore target
🌐 https://ceramichesole.com
🔎 fonte: CSV
```

## Installazione

1. Crea un bot con **@BotFather** e prendi il token.
2. n8n → **Import from file** → `workflow/telegram-lead-alert.json`
3. Nodo *Invia su Telegram*: crea la credenziale con il token.
4. Imposta la variabile d'ambiente `TELEGRAM_CHAT_ID` (o scrivi il chat ID direttamente nel nodo).
5. Prova con **Avvio manuale (test)**, poi attiva il workflow e invia i lead a `POST /webhook/lead-alert`.

Funziona in coppia con [n8n-lead-cleaner](https://github.com/laino23/n8n-lead-cleaner), che calcola lo score.
Codice anche in [`code/format-alert.js`](code/format-alert.js).
