// The weather at the Eiger right now, for the game Last Hold. The key stays here; the game only sees a few numbers.
const crypto = require('crypto');
const PLACE = '46.5776/8.0054';
const b64 = x => Buffer.from(x).toString('base64url');
function pem(raw) {            // however the key was pasted (line breaks lost, "\n" written out): put it back in order
  const body = raw.replace(/\\n/g, '').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  return `-----BEGIN PRIVATE KEY-----\n${body.match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----\n`;
}
function token(e, now) {
  const t = Math.floor(now / 1000), head = { alg: 'ES256', kid: e.WEATHERKIT_KEY_ID, typ: 'JWT', id: `${e.WEATHERKIT_TEAM_ID}.${e.WEATHERKIT_SERVICE_ID}` };
  const s = b64(JSON.stringify(head)) + '.' + b64(JSON.stringify({ iss: e.WEATHERKIT_TEAM_ID, iat: t, exp: t + 600, sub: e.WEATHERKIT_SERVICE_ID }));
  return s + '.' + crypto.sign('sha256', Buffer.from(s), { key: pem(e.WEATHERKIT_KEY), dsaEncoding: 'ieee-p1363' }).toString('base64url');
}
module.exports = async (req, res) => {
  const e = process.env; res.setHeader('Content-Type', 'application/json');
  const no = (code, why) => { res.setHeader('Cache-Control', 'public, s-maxage=60'); res.statusCode = code; res.end(JSON.stringify({ ok: false, why })); };
  if (!['WEATHERKIT_KEY', 'WEATHERKIT_KEY_ID', 'WEATHERKIT_TEAM_ID', 'WEATHERKIT_SERVICE_ID'].every(k => e[k])) return no(503, 'not set up');
  try {
    const r = await fetch(`https://weatherkit.apple.com/api/v1/weather/en/${PLACE}?dataSets=currentWeather&timezone=Europe/Zurich`, { headers: { Authorization: 'Bearer ' + token(e, Date.now()) }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) return no(502, 'apple ' + r.status);
    const w = (await r.json()).currentWeather, left = Math.round((Date.parse(w.metadata.expireTime) - Date.now()) / 1000), keep = Math.max(60, Math.min(3600, left || 300));          // everybody shares one answer until Apple says it is old
    res.setHeader('Cache-Control', `public, s-maxage=${keep}`);
    res.end(JSON.stringify({ ok: true, at: w.asOf, code: w.conditionCode, cloud: w.cloudCover, snow: w.precipitationIntensity, wind: w.windSpeed, gust: w.windGust, temp: w.temperature, seen: w.visibility, day: w.daylight, source: w.metadata.attributionURL }));
  } catch (x) { no(502, 'no answer'); }
};
module.exports.token = token;
