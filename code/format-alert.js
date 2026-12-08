// n8n Code node ("Run Once for All Items")
// Filtra i lead caldi, evita doppi avvisi (24h) e prepara il messaggio Telegram.
const MIN_SCORE = 60;
const COOLDOWN_MS = 24 * 60 * 60 * 1000;
const store = $getWorkflowStaticData('global');
store.sent = store.sent || {};
const now = Date.now();
for (const [k, t] of Object.entries(store.sent)) if (now - t > COOLDOWN_MS) delete store.sent[k];

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const out = [];
for (const { json: l } of $input.all()) {
  const score = Number(l.score) || 0;
  if (score < MIN_SCORE) continue;
  const key = (l.sito || l.email || `${l.azienda}|${l.citta}`).toLowerCase();
  if (store.sent[key]) continue;
  store.sent[key] = now;
  const icon = score >= 80 ? '🔥' : '⭐';
  const lines = [
    `${icon} <b>Lead caldo: ${esc(l.azienda)}</b> — score <b>${score}</b>`,
    l.citta && `📍 ${esc(l.citta)}${l.settore ? ' · ' + esc(l.settore) : ''}`,
    l.motivi && `✅ ${esc(l.motivi)}`,
    l.sito && `🌐 ${esc(l.sito)}`,
    l.email && `✉️ ${esc(l.email)}`,
    l.telefono && `📞 ${esc(l.telefono)}`,
    l.fonte && `🔎 fonte: ${esc(l.fonte)}`,
  ].filter(Boolean);
  out.push({ json: { key, score, text: lines.join('\n') } });
}
return out;
