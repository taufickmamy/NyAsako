/**
 * L'API peut renvoyer les listes sous plusieurs formes :
 *   [ ... ]  |  { projects: [...] }  |  { data: [...] }  |  { data: { projects: [...] } }
 * Ces helpers uniformisent la lecture des réponses.
 */

export function unwrapList(body, key) {
  const payload = body?.data !== undefined ? body.data : body;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.[key])) return payload[key];
  if (Array.isArray(body?.[key])) return body[key];
  return [];
}

export function unwrapOne(body, key) {
  const payload = body?.data !== undefined ? body.data : body;
  if (key && payload?.[key]) return payload[key];
  if (payload && typeof payload === "object" && !Array.isArray(payload)) return payload;
  return body;
}
