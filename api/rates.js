const SOURCE = 'https://openexchangerates.org/api/latest.json';
const HOLD = 4500;
let saved = null;

function send(res, code, body, seconds) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.setHeader('Vercel-CDN-Cache-Control', 'public, max-age=' + seconds);
  res.status(code).json(body);
}

module.exports = async function (req, res) {
  if (req.method !== 'GET') return send(res, 405, { error: 'method' }, 0);
  if (String(req.url || '').includes('?')) return send(res, 400, { error: 'query' }, 86400);
  const key = (process.env.RATES_KEY || '').trim();
  if (!key) return send(res, 200, { error: 'off' }, 60);
  if (saved && Date.now() - saved.got < HOLD * 1000) return send(res, 200, saved.body, Math.max(60, Math.round(HOLD - (Date.now() - saved.got) / 1000)));
  try {
    const r = await fetch(SOURCE, { headers: { Authorization: 'Token ' + key }, signal: AbortSignal.timeout(7000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (j.base !== 'USD' || !(j.timestamp > 0) || !j.rates || !(j.rates.INR > 0) || !(j.rates.EUR > 0)) throw new Error('data');
    saved = { got: Date.now(), body: { at: j.timestamp, rates: j.rates } };
    return send(res, 200, saved.body, HOLD);
  } catch (e) {
    console.error('rates', String(e && e.message).slice(0, 80));
    return send(res, 200, { error: 'busy' }, 900);
  }
};
