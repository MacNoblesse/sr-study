import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-cellulaire',
      title: 'Le concept cellulaire et l\'accès multiple',
      intro: 'Pourquoi on découpe le territoire en cellules et comment on partage la radio.',
      sections: [
        {
          h: 'Cellules et réutilisation des fréquences',
          body: `Le spectre est rare. On découpe donc le territoire en ==cellules== (dessinées en hexagones), chacune servie par une station de base. Les mêmes fréquences sont ==réutilisées== dans des cellules assez éloignées pour ne pas se brouiller.
- Un ==motif== (cluster) de K cellules utilise toutes les fréquences une fois. Valeurs possibles : K = i² + ij + j² (3, 4, 7, 12…).
- Distance de réutilisation : ==D = R × √(3K)== (R = rayon de la cellule).
- Plus K est grand, moins il y a d'interférences, mais moins il y a de canaux par cellule.
Tailles : ==macrocellules== (campagne, plusieurs km), ==microcellules== (ville), **picocellules** et **femtocellules** (bâtiments).
La **sectorisation** divise une cellule en 3 secteurs de 120° avec des antennes directives.`,
        },
        {
          h: 'Les techniques d\'accès multiple',
          body: `| Technique | Partage par | Utilisée dans |
|---|---|---|
| ==FDMA== | fréquence | 1G (analogique) |
| ==TDMA== | temps (intervalles) | 2G GSM (avec FDMA) |
| ==CDMA== | code | 3G UMTS (WCDMA) |
| ==OFDMA== | sous-porteuses orthogonales | 4G LTE (descendant), 5G |
**Duplexage** : ==FDD== (deux fréquences, une par sens) ou ==TDD== (une fréquence, des intervalles de temps alternés).`,
        },
      ],
      keys: ['Réutilisation des fréquences dans des cellules éloignées', 'K = i² + ij + j² ; D = R√(3K)', 'Macro, micro, pico, femto', 'FDMA 1G, TDMA 2G, CDMA 3G, OFDMA 4G/5G', 'FDD / TDD'],
      kind: 'base',
    },
    {
      id: 'b-5g',
      title: 'La 5G',
      intro: 'Ce qui change par rapport à la 4G.',
      sections: [
        {
          h: 'Les trois familles d\'usages',
          body: `- ==eMBB== (enhanced Mobile Broadband) : très haut débit mobile, jusqu'à ==20 Gbit/s== en pointe (vidéo 4K, réalité virtuelle).
- ==URLLC== (Ultra-Reliable Low Latency) : latence de l'ordre de ==1 ms== et grande fiabilité (voiture autonome, chirurgie à distance, industrie).
- ==mMTC== (massive Machine Type Communications) : jusqu'à ==1 million d'objets par km²== (IoT, compteurs, capteurs).`,
        },
        {
          h: 'Les technologies',
          body: `- **Nouvelles bandes** : sous 6 GHz (3,5 GHz, bonne couverture) et ==ondes millimétriques== (26 GHz et plus : très haut débit, portée courte).
- ==Massive MIMO== : des dizaines d'antennes sur chaque station.
- ==Beamforming== : le signal est concentré en faisceau vers l'utilisateur.
- ==Network slicing== : découper un même réseau physique en **tranches** virtuelles adaptées à chaque usage.
- Cœur de réseau **5GC** basé sur des services virtualisés ; la station de base s'appelle ==gNodeB==.
- Déploiement ==NSA== (non autonome, s'appuie sur le cœur 4G) puis ==SA== (autonome, cœur 5G).`,
        },
        {
          h: 'Les générations en un tableau',
          body: `| Génération | Station | Débit typique | Nouveauté |
|---|---|---|---|
| 2G GSM | BTS | 9,6 kbit/s (voix, SMS) | numérique |
| 2,5G GPRS / EDGE | BTS | 50 à 200 kbit/s | données en paquets |
| 3G UMTS | NodeB | 384 kbit/s → HSPA 42 Mbit/s | Internet mobile |
| 4G LTE | eNodeB | ~100 Mbit/s → 1 Gbit/s | tout IP, VoLTE |
| 5G NR | gNodeB | 1 à 20 Gbit/s | latence 1 ms, slicing |`,
        },
      ],
      keys: ['eMBB, URLLC, mMTC', '20 Gbit/s, 1 ms, 1 million d\'objets/km²', 'Massive MIMO, beamforming, slicing', 'BTS, NodeB, eNodeB, gNodeB', 'NSA puis SA'],
      kind: 'base',
    },
  ],
  flash: [
    ['Pourquoi découper le territoire en cellules ?', 'Pour réutiliser les mêmes fréquences dans des cellules éloignées.'],
    ['Formule de la distance de réutilisation ?', 'D = R × √(3K).'],
    ['Valeurs possibles de la taille du motif K ?', 'K = i² + ij + j² : 1, 3, 4, 7, 12…'],
    ['Qu\'est-ce que la sectorisation ?', 'Diviser une cellule en secteurs (souvent 3 × 120°) avec des antennes directives.'],
    ['Technique d\'accès de la 3G ?', 'CDMA (WCDMA).'],
    ['Technique d\'accès de la 4G ?', 'OFDMA (en voie descendante).'],
    ['Différence FDD / TDD ?', 'FDD : une fréquence par sens. TDD : une seule fréquence, temps partagé.'],
    ['Les trois familles d\'usages de la 5G ?', 'eMBB (haut débit), URLLC (faible latence), mMTC (objets massifs).'],
    ['Latence visée par la 5G ?', 'Environ 1 ms.'],
    ['Qu\'est-ce que le network slicing ?', 'Découper le réseau physique en tranches virtuelles adaptées à chaque usage.'],
    ['Nom de la station de base 5G ?', 'gNodeB.'],
    ['Différence 5G NSA / SA ?', 'NSA s\'appuie sur le cœur 4G ; SA utilise un cœur 5G.'],
  ],
  qcm: [
    { q: 'La technique d\'accès multiple du GSM :', o: ['CDMA', 'TDMA + FDMA', 'OFDMA', 'SDMA'], a: 1, e: '' },
    { q: 'Avec R = 2 km et K = 7, la distance de réutilisation vaut environ :', o: ['4,6 km', '9,2 km', '14 km', '21 km'], a: 1, e: 'D = 2 × √21 ≈ 9,2 km.' },
    { q: 'L\'usage 5G pour la voiture autonome :', o: ['eMBB', 'URLLC', 'mMTC', 'VoLTE'], a: 1, e: 'Il faut une latence très faible.' },
    { q: 'La technique qui concentre le signal vers l\'utilisateur :', o: ['slicing', 'beamforming', 'handover', 'TDD'], a: 1, e: '' },
    { q: 'La station de base 4G :', o: ['BTS', 'NodeB', 'eNodeB', 'gNodeB'], a: 2, e: '' },
  ],
  tf: [
    { s: 'Les ondes millimétriques portent loin.', v: false, why: 'Très haut débit, mais portée courte.' },
    { s: 'Un motif plus grand réduit les interférences.', v: true, why: 'Les cellules de même fréquence sont plus éloignées.' },
  ],
  pairs: [['CDMA', '3G'], ['OFDMA', '4G'], ['URLLC', 'Latence 1 ms'], ['mMTC', 'IoT massif']],
}
export default b
