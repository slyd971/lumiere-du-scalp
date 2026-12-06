# Lumière du scalp — Presskit

Presskit Next.js de Lumière du scalp (Chloé, institut de trichologie), construit sur
le modèle du presskit Sophie Beauty.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Modifier le contenu

Tous les textes, tarifs, liens (réservation, réseaux) et chemins d'images sont
centralisés dans [`content/site.ts`](content/site.ts). Aucun besoin de toucher aux
composants React dans `components/`.

## Structure

- `/` — page principale : institut de trichologie (hero, parcours, vidéo, tarifs, avis, contact)
- `/creation-de-contenu` — page séparée, accessible via le bouton « En savoir plus : création de contenu » en bas de la bio
- `content/site.ts` — contenu éditable
- `public/assets/` — logo, photos et vidéo

## SEO

Copier `.env.local.example` en `.env.local` et renseigner `NEXT_PUBLIC_SITE_URL`
avec le vrai domaine. Sur Vercel, ajouter aussi `NEXT_PUBLIC_SITE_URL` dans
Project Settings → Environment Variables, puis redéployer.

## Build production

```bash
npm run build
npm start
```
