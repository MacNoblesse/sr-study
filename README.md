# Révision SR3

Plateforme de révision hors ligne pour la L3 Systèmes et Réseaux (IAI Cameroun) : 17 matières de S5 et S6, fiches courtes, flashcards à répétition espacée, QCM chronométrés, examens blancs sur 20, épreuves types corrigées et mini-jeux. La progression se synchronise entre le PC et le téléphone grâce à Supabase.

## Lancer en local

```bash
npm install
npm run dev
```

## Mettre en ligne

Toutes les étapes (Supabase, GitHub Pages, installation sur le téléphone) sont dans [DEPLOIEMENT.md](DEPLOIEMENT.md).

## Où est le contenu

- `src/content/<matière>.ts` : les points tirés des épreuves IAI.
- `src/content/base/<matière>.ts` : les notions générales du cours.
