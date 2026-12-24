# Mettre l'appli en ligne et synchroniser PC + téléphone

Trois étapes, toutes gratuites. Compte environ 20 minutes la première fois.

## 1. Créer la base Supabase (pour la synchronisation)

1. Crée un compte sur https://supabase.com, puis **New project** (choisis un mot de passe de base de données et la région la plus proche, par ex. *West EU*).
2. Dans **SQL Editor > New query**, colle le contenu de `supabase/schema.sql` puis clique **Run**.
3. Dans **Authentication > Sign In / Providers > Email** : laisse *Email* activé.
4. Dans **Authentication > URL Configuration** :
   - **Site URL** : `https://macnoblesse.github.io/sr-study/`
   - **Redirect URLs** : ajoute `https://macnoblesse.github.io/sr-study/**` (et `http://localhost:5173/**` pour tester en local).

   Ne touche pas aux modèles d'e-mail : sans serveur SMTP personnel, Supabase ne permet plus de les modifier. L'e-mail par défaut contient un **lien de connexion** ; l'appli l'accepte. Ouvre ce lien **sur l'appareil qui l'a demandé**.
5. Dans **Project Settings > API**, note :
   - **Project URL** (`https://xxxx.supabase.co`)
   - la clé **anon public**.

   Ces deux valeurs sont publiques par conception : la sécurité vient des règles RLS créées à l'étape 2.

> Le service d'e-mail gratuit de Supabase est limité à quelques messages par heure : largement assez pour toi seul.

## 2. Publier sur GitHub Pages

1. Crée un dépôt sur GitHub, par exemple `revision-sr3` (public : GitHub Pages gratuit l'exige pour un compte gratuit).
2. Dans le dépôt : **Settings > Secrets and variables > Actions > New repository secret**, ajoute :
   - `VITE_SUPABASE_URL` = ton Project URL
   - `VITE_SUPABASE_ANON_KEY` = ta clé anon
3. **Settings > Pages > Build and deployment > Source : GitHub Actions**.
4. Depuis le dossier `revision-sr3` sur ton PC :

   ```bash
   git init -b main
   git add .
   git commit -m "Révision SR3"
   git remote add origin https://github.com/TON_PSEUDO/revision-sr3.git
   git push -u origin main
   ```

5. Onglet **Actions** : attends la fin du workflow « Publier sur GitHub Pages ». L'adresse s'affiche, de la forme `https://TON_PSEUDO.github.io/revision-sr3/`.

Si tu ne mets pas les secrets, l'appli fonctionne quand même : tu pourras coller l'URL et la clé dans l'écran **Compte** de chaque appareil.

## 3. Installer sur le PC et le téléphone

- **Téléphone (Chrome Android)** : ouvre l'adresse, menu ⋮ > **Ajouter à l'écran d'accueil** (ou « Installer l'application »).
- **PC (Chrome / Edge)** : icône d'installation à droite de la barre d'adresse.
- Dans **Compte**, saisis la même adresse e-mail sur chaque appareil, puis ouvre le lien reçu sur ce même appareil.

Après la première ouverture, tout marche hors connexion. La progression est enregistrée sur l'appareil, puis envoyée au compte dès que le réseau revient ; à l'ouverture, l'appli récupère ce qui a été fait sur l'autre appareil.

## Travailler sur l'appli en local

```bash
npm install
npm run dev
```

Le contenu des matières se trouve dans `src/content/<matière>.ts` : chaque fichier contient les fiches, flashcards, QCM, questions ouvertes et jeux. Après une modification, un `git push` republie le site.
