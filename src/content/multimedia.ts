import type { Subject } from '../types'

const s: Subject = {
  id: 'multimedia',
  title: 'Techniques multimédia et infographie',
  short: 'Multimédia',
  semester: 'S6',
  ue: 'Audit et Multimédia',
  tags: ['Couleurs', 'Résolution', 'Formats', 'Compression', 'Affiche'],
  format: '2 h · questions de cours (DPI, RVB, CMJN) + projet de conception d\'affiche (analyse, choix, avant-projet).',
  patterns: [
    { src: 'Examen GL3/SR3', what: 'Définir DPI ; RVB et intensité de 0 à 255 ; CMJN en pourcentage d\'encre.' },
    { src: 'Examen GL3/SR3', what: 'Projet d\'affiche « La ségrégation » en milieu scolaire : analyse du thème, choix des éléments graphiques, avant-projet (rough).' },
  ],
  chapters: [
    {
      id: 'image',
      title: 'L\'image numérique',
      intro: 'Pixels, résolution et poids.',
      sections: [
        {
          h: 'Matriciel et vectoriel',
          body: `- **Image matricielle (bitmap)** : grille de ==pixels==. Perd en qualité à l'agrandissement. Formats JPEG, PNG, GIF, BMP, TIFF. Logiciels : Photoshop, GIMP.
- **Image vectorielle** : formes décrites par des ==équations== (courbes, droites). Agrandissable sans perte. Formats SVG, AI, EPS, PDF. Logiciels : Illustrator, Inkscape, CorelDRAW.`,
        },
        {
          h: 'Résolution et définition',
          body: `- **Définition** : nombre total de pixels (ex. 1920 × 1080).
- **Résolution** : densité de points, en ==DPI (dots per inch, points par pouce)== ou PPI. 1 pouce = 2,54 cm.
- Écran : 72 à 96 DPI ; ==impression : 300 DPI==.
- Taille d'impression = pixels ÷ DPI. Ex. 3000 px à 300 DPI → 10 pouces = 25,4 cm.
- **Poids** non compressé = largeur × hauteur × profondeur (bits) ÷ 8. 1920 × 1080 en 24 bits → ≈ 6,2 Mo.`,
        },
      ],
      keys: ['Matriciel = pixels ; vectoriel = équations', 'DPI = points par pouce ; 300 DPI pour l\'impression', 'Poids = L × H × bits ÷ 8'],
    },
    {
      id: 'couleur',
      title: 'Les modèles de couleur',
      intro: 'Écran ou papier : deux logiques opposées.',
      sections: [
        {
          h: 'RVB et CMJN',
          body: `- **RVB (RGB)** : synthèse ==additive== de la lumière (écrans). Chaque canal Rouge, Vert, Bleu a une ==intensité de 0 à 255== (8 bits). R + V + B à fond = **blanc** ; tout à 0 = noir. 256³ ≈ 16,7 millions de couleurs.
- **CMJN (CMYK)** : synthèse ==soustractive== des encres (impression). Cyan, Magenta, Jaune, Noir exprimés en ==pourcentage d'encre (0 à 100 %)==. C + M + J = un brun-noir, d'où l'ajout du noir (K).
- Hexadécimal web : #FF0000 = rouge.
- Un document destiné à l'impression se prépare en CMJN à 300 DPI.
[[schema:rgb-cmyk]]`,
        },
        {
          h: 'Harmonie',
          body: `- **Couleurs complémentaires** : opposées sur le cercle chromatique (bleu / orange) : fort contraste.
- **Analogues** : voisines (bleu, bleu-vert, vert) : harmonie douce.
- Chaudes (rouge, orange) : énergie, alerte. Froides (bleu, vert) : calme, confiance.
- Contraste texte / fond suffisant pour la lisibilité.`,
        },
      ],
      keys: ['RVB additif, 0-255, écrans', 'CMJN soustractif, % d\'encre, impression', 'Complémentaires = contraste'],
    },
    {
      id: 'formats',
      title: 'Formats et compression',
      intro: 'Choisir le bon fichier pour chaque usage.',
      sections: [
        {
          h: 'Compression',
          body: `- **Sans perte** : on retrouve exactement l'original (PNG, GIF, ZIP, FLAC). Algorithmes RLE, LZW, Huffman.
- **Avec perte** : on supprime ce que l'œil ou l'oreille perçoit peu (JPEG, MP3, MPEG-4/H.264). Taux bien plus élevés.
| Format | Usage |
|---|---|
| JPEG | photos (avec perte) |
| PNG | logos, transparence (sans perte) |
| GIF | animations simples, 256 couleurs |
| SVG | logos, icônes vectoriels |
| MP3 / AAC | audio compressé |
| MP4 (H.264) | vidéo |`,
        },
        {
          h: 'Son et vidéo',
          body: `- Son numérique : ==échantillonnage== (fréquence, ex. 44,1 kHz pour un CD) et ==quantification== (bits par échantillon, ex. 16 bits). Débit CD = 44 100 × 16 × 2 canaux ≈ 1,41 Mb/s.
- Vidéo : suite d'images (25 ou 30 images/s) ; débit = pixels × bits × images/s (puis compression).`,
        },
      ],
      keys: ['Sans perte : PNG, GIF ; avec perte : JPEG, MP3', 'Son : échantillonnage + quantification', 'CD : 44,1 kHz, 16 bits, stéréo'],
    },
    {
      id: 'affiche',
      title: 'Concevoir une affiche',
      intro: 'Méthode pour le projet de l\'examen.',
      sections: [
        {
          h: 'Les trois temps',
          body: `1. **Analyse du thème** : ==cible== (élèves, parents, enseignants), ==message== (ex. « tous égaux à l'école »), ==objectif== (sensibiliser, faire changer un comportement), contexte et lieu d'affichage.
2. **Choix des éléments** : ==image== forte (symbole, photo), ==slogan== court, ==typographie== lisible (titre gros, 2 polices maximum), ==couleurs== cohérentes avec le message, hiérarchie visuelle, logo de l'établissement.
3. **Avant-projet** : ==rough== (croquis à main levée), puis maquette, choix du format (A3, A2), mise en page.`,
        },
        {
          h: 'Exemple : « La ségrégation » à l\'école',
          body: `- Cible : élèves de 12 à 18 ans. Message : refuser toute exclusion (origine, handicap, sexe, langue). Objectif : sensibiliser et favoriser l'inclusion.
- Visuel : des mains de couleurs différentes qui se rejoignent, ou un banc partagé.
- Slogan : « Une classe, une seule famille ».
- Couleurs : bleu (confiance) et orange (énergie), contraste fort ; police sans empattement épaisse pour le titre.
- Mise en page : visuel au centre, slogan en haut, informations et logo en bas.`,
        },
      ],
      keys: ['Analyse : cible, message, objectif', 'Choix : image, slogan, typo, couleurs', 'Avant-projet : rough puis maquette'],
    },
  ],
  flash: [
    ['Que signifie DPI ?', 'Dots per inch : nombre de points par pouce (2,54 cm).'],
    ['Résolution conseillée pour l\'impression ?', '300 DPI.'],
    ['Synthèse du modèle RVB ?', 'Additive (lumière, écrans).'],
    ['Plage d\'intensité d\'un canal RVB ?', '0 à 255.'],
    ['Que donne R = V = B = 255 ?', 'Du blanc.'],
    ['Synthèse du modèle CMJN ?', 'Soustractive (encres, impression).'],
    ['Comment s\'expriment les valeurs CMJN ?', 'En pourcentage d\'encre (0 à 100 %).'],
    ['Pourquoi ajouter le noir (K) en CMJN ?', 'C + M + J donne un noir imparfait et consomme trop d\'encre.'],
    ['Différence matriciel et vectoriel ?', 'Matriciel : pixels, perd en qualité à l\'agrandissement. Vectoriel : formes mathématiques, sans perte.'],
    ['Format pour un logo avec transparence ?', 'PNG (ou SVG si vectoriel).'],
    ['JPEG compresse avec ou sans perte ?', 'Avec perte.'],
    ['Poids brut d\'une image 1920×1080 en 24 bits ?', '≈ 6,2 Mo.'],
    ['Qu\'est-ce que l\'échantillonnage ?', 'Mesurer le signal à intervalles réguliers (ex. 44,1 kHz).'],
    ['Qu\'est-ce qu\'un rough ?', 'Un croquis rapide à main levée de l\'affiche.'],
    ['Trois éléments de l\'analyse d\'un thème d\'affiche ?', 'La cible, le message, l\'objectif.'],
    ['Couleurs complémentaires ?', 'Opposées sur le cercle chromatique (ex. bleu et orange).'],
  ],
  qcm: [
    { q: 'Le DPI mesure :', o: ['la taille du fichier', 'le nombre de points par pouce', 'le nombre de couleurs', 'la vitesse d\'impression'], a: 1, e: '' },
    { q: 'En RVB, l\'intensité de chaque canal varie de :', o: ['0 à 100', '0 à 255', '0 à 1024', '1 à 16'], a: 1, e: '' },
    { q: 'Le CMJN est utilisé pour :', o: ['les écrans', 'l\'impression', 'la vidéo', 'le web'], a: 1, e: '' },
    { q: 'Les valeurs CMJN sont exprimées en :', o: ['pixels', 'pourcentage d\'encre', 'hertz', 'octets'], a: 1, e: '' },
    { q: 'Format vectoriel :', o: ['JPEG', 'PNG', 'SVG', 'BMP'], a: 2, e: '' },
    { q: 'Compression sans perte :', o: ['JPEG', 'MP3', 'PNG', 'H.264'], a: 2, e: '' },
    { q: 'Mélange additif rouge + vert :', o: ['jaune', 'violet', 'cyan', 'noir'], a: 0, e: '' },
    { q: 'Une image de 3000 px imprimée à 300 DPI mesure :', o: ['10 cm', '25,4 cm', '30 cm', '3 m'], a: 1, e: '10 pouces.' },
    { q: 'Premier temps de la conception d\'une affiche :', o: ['impression', 'analyse du thème', 'choix du papier', 'diffusion'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Projet : concevoir une affiche de sensibilisation sur « La ségrégation » en milieu scolaire. Présenter l\'analyse, les choix et l\'avant-projet.',
      pts: 10,
      model: `**1. Analyse** : cible (élèves de collège et lycée), message (refuser l'exclusion, tous égaux), objectif (sensibiliser, favoriser l'inclusion), lieu (couloirs, salles).
**2. Choix** : visuel de mains de couleurs différentes réunies ; slogan court « Une classe, une seule famille » ; typographie sans empattement épaisse pour le titre, deux polices maximum ; bleu (confiance) et orange (énergie) en contraste ; hiérarchie : slogan, visuel, informations.
**3. Avant-projet** : rough à main levée, puis maquette au format A3 portrait, CMJN, 300 DPI : slogan en haut, visuel au centre, logo et appel à l'action en bas.`,
      keys: ['Cible, message, objectif', 'Image, slogan, typo, couleurs justifiés', 'Rough, format, CMJN 300 DPI'],
    },
  ],
  pairs: [
    ['RVB', 'Synthèse additive'],
    ['CMJN', 'Synthèse soustractive'],
    ['DPI', 'Points par pouce'],
    ['JPEG', 'Photo avec perte'],
    ['PNG', 'Transparence sans perte'],
    ['SVG', 'Vectoriel'],
    ['Rough', 'Croquis de l\'affiche'],
    ['44,1 kHz', 'Échantillonnage CD'],
  ],
  order: [
    { title: 'Conception d\'une affiche', items: ['Analyser le thème', 'Définir cible et message', 'Choisir image, slogan, couleurs', 'Faire le rough', 'Réaliser la maquette', 'Préparer l\'impression'] },
  ],
  tf: [
    { s: 'Une image vectorielle se pixellise quand on l\'agrandit.', v: false, why: 'C\'est le cas du matriciel.' },
    { s: 'Pour imprimer, on prépare le fichier en CMJN.', v: true, why: '' },
    { s: 'En RVB, (0, 0, 0) donne du blanc.', v: false, why: 'Noir.' },
    { s: 'GIF est limité à 256 couleurs.', v: true, why: 'Palette 8 bits.' },
  ],
}
export default s
