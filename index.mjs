const STRIP = new Set(['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid']);
export function canonicalizeUrl(rawUrl) {
  const u = new URL(rawUrl);
  for (const k of [...u.searchParams.keys()]) if (STRIP.has(k.toLowerCase())) u.searchParams.delete(k);
  u.searchParams.sort();
  return u.toString();
}
