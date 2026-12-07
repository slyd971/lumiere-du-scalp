// Domaine de production du site. À définir via la variable d'environnement
// NEXT_PUBLIC_SITE_URL (voir .env.local.example) — utilisé pour les URLs
// canoniques, le sitemap, robots.txt et les images Open Graph.
// Tolérant : ajoute https:// s'il manque, retire les espaces et le « / » final.
function normalizeSiteUrl(raw?: string): string {
  const value = (raw ?? "").trim().replace(/\/+$/, "");
  if (!value) return "http://localhost:3000";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
