import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-typo',
      title: 'Typographie et mise en page',
      intro: 'Les règles qui rendent un document lisible.',
      sections: [
        {
          h: 'La typographie',
          body: `- ==Avec empattement (serif)== : Times, Garamond. Lecture longue sur papier, ton classique.
- ==Sans empattement (sans serif)== : Arial, Helvetica. Écran, titres, ton moderne.
- **Manuscrite** et **fantaisie** : à réserver aux titres courts.
Le ==corps== (taille) se mesure en points. Les **graisses** vont de light à black.
Règles : ==deux polices maximum==, un titre nettement plus grand que le texte, pas de texte entier en capitales, des lignes de 50 à 80 caractères.`,
        },
        {
          h: 'Les principes de mise en page',
          body: `- ==Hiérarchie== : l'œil doit voir d'abord l'essentiel (taille, couleur, position).
- ==Alignement== : chaque élément s'aligne sur une ligne invisible (une grille).
- ==Proximité== : on rapproche ce qui va ensemble.
- ==Contraste== : texte foncé sur fond clair ou l'inverse.
- ==Répétition== : mêmes couleurs, polices et styles partout, pour l'unité.
- **Espace blanc** : laisser respirer ; un document trop chargé ne se lit pas.
- **Règle des tiers** : placer les points forts sur les lignes qui divisent l'image en trois.
Le sens de lecture occidental suit un ==Z== ou un ==F== : le haut à gauche est vu en premier.`,
        },
      ],
      keys: ['Serif : papier ; sans serif : écran, titres', 'Deux polices maximum', 'Hiérarchie, alignement, proximité, contraste, répétition', 'Espace blanc, règle des tiers', 'Lecture en Z ou en F'],
      kind: 'base',
    },
    {
      id: 'b-outils',
      title: 'Logiciels et retouche d\'image',
      intro: 'Choisir le bon outil et connaître les opérations de base.',
      sections: [
        {
          h: 'Les familles de logiciels',
          body: `| Besoin | Logiciel | Libre équivalent |
|---|---|---|
| Retouche d'images ==matricielles== | ==Photoshop== | GIMP |
| Dessin ==vectoriel== (logo) | ==Illustrator==, CorelDRAW | Inkscape |
| Mise en page (brochure, magazine) | ==InDesign== | Scribus |
| Montage vidéo | Premiere Pro, DaVinci Resolve | Shotcut, Kdenlive |
| Son | Audition | Audacity |
| En ligne, rapide | Canva | |`,
        },
        {
          h: 'Les notions de retouche',
          body: `- ==Calques== : des feuilles transparentes superposées ; on modifie un élément sans toucher aux autres.
- ==Masque de fusion== : cacher une partie d'un calque sans l'effacer (retouche non destructive).
- **Sélection** : lasso, baguette magique, plume (tracé précis).
- **Recadrage**, **redimensionnement** (attention à la résolution), **luminosité / contraste**, **niveaux**, **saturation**.
- **Tampon de duplication** : recopier une zone pour effacer un défaut.
- Formats de travail : ==PSD== (Photoshop, garde les calques), ==AI== / ==SVG== (vectoriel). Exporter en JPEG ou PNG pour diffuser.`,
        },
        {
          h: 'La vidéo en bref',
          body: `- **Cadence** : nombre d'images par seconde (==25 i/s== en Europe et en Afrique, PAL ; 30 en Amérique).
- **Définition** : HD 1280 × 720, ==Full HD 1920 × 1080==, 4K 3840 × 2160.
- **Codec** (compresser / décompresser) : ==H.264==, H.265 ; le **conteneur** (MP4, MKV, AVI) regroupe vidéo, son et sous-titres.
- **Débit** (bitrate) : plus il est élevé, meilleure est la qualité et plus gros est le fichier.`,
        },
      ],
      keys: ['Photoshop matriciel, Illustrator vectoriel, InDesign mise en page', 'Calques et masques = non destructif', 'PSD garde les calques', '25 i/s, Full HD 1920 × 1080', 'Codec H.264 ≠ conteneur MP4'],
      kind: 'base',
    },
  ],
  flash: [
    ['Police avec ou sans empattement pour un écran ?', 'Sans empattement (Arial, Helvetica).'],
    ['Combien de polices au maximum dans un document ?', 'Deux.'],
    ['Cinq principes de mise en page ?', 'Hiérarchie, alignement, proximité, contraste, répétition.'],
    ['Qu\'est-ce que la règle des tiers ?', 'Placer les éléments forts sur les lignes qui divisent l\'image en trois.'],
    ['Logiciel pour créer un logo vectoriel ?', 'Illustrator (ou Inkscape, CorelDRAW).'],
    ['Logiciel pour mettre en page une brochure ?', 'InDesign (ou Scribus).'],
    ['Qu\'est-ce qu\'un calque ?', 'Une couche transparente superposée qu\'on modifie indépendamment des autres.'],
    ['Intérêt d\'un masque de fusion ?', 'Cacher une partie d\'un calque sans l\'effacer : retouche non destructive.'],
    ['Format qui garde les calques Photoshop ?', 'PSD.'],
    ['Cadence vidéo en système PAL ?', '25 images par seconde.'],
    ['Différence codec / conteneur ?', 'Le codec compresse la vidéo (H.264) ; le conteneur regroupe les flux (MP4).'],
  ],
  qcm: [
    { q: 'L\'équivalent libre de Photoshop :', o: ['Inkscape', 'GIMP', 'Scribus', 'Audacity'], a: 1, e: '' },
    { q: 'La définition Full HD :', o: ['1280 × 720', '1920 × 1080', '3840 × 2160', '720 × 576'], a: 1, e: '' },
    { q: 'Le principe qui consiste à rapprocher ce qui va ensemble :', o: ['contraste', 'proximité', 'répétition', 'hiérarchie'], a: 1, e: '' },
    { q: 'H.264 est :', o: ['un conteneur', 'un codec', 'une résolution', 'une police'], a: 1, e: '' },
    { q: 'L\'outil pour effacer un défaut en recopiant une zone voisine :', o: ['lasso', 'tampon de duplication', 'plume', 'recadrage'], a: 1, e: '' },
  ],
  tf: [
    { s: 'Écrire tout un paragraphe en capitales améliore la lisibilité.', v: false, why: 'Les capitales se lisent plus difficilement.' },
    { s: 'Un masque de fusion supprime définitivement les pixels.', v: false, why: 'Il les cache seulement.' },
  ],
  pairs: [['Illustrator', 'Vectoriel'], ['InDesign', 'Mise en page'], ['PSD', 'Calques'], ['MP4', 'Conteneur']],
}
export default b
