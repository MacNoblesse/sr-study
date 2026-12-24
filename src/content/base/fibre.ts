import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-pertes',
      title: 'Atténuation, dispersion et bilan optique',
      intro: 'Ce qui limite la distance d\'une liaison fibre.',
      sections: [
        {
          h: 'L\'atténuation',
          body: `La puissance diminue le long de la fibre. On l'exprime en ==dB/km==.
Causes : ==absorption== (impuretés, ions OH⁻), ==diffusion de Rayleigh== (petites irrégularités du verre), ==courbures== (macro et microcourbures), ==épissures== et ==connecteurs==.
Les **fenêtres** de transmission, là où la fibre absorbe peu :
| Fenêtre | Longueur d'onde | Atténuation typique |
|---|---|---|
| 1ʳᵉ | 850 nm | ~2,5 dB/km (multimode) |
| 2ᵉ | ==1310 nm== | ~0,35 dB/km |
| 3ᵉ | ==1550 nm== | ==~0,2 dB/km== (la plus faible) |`,
        },
        {
          h: 'La dispersion',
          body: `La dispersion ==élargit les impulsions== : à force, elles se chevauchent et le récepteur ne les distingue plus. Elle limite le ==débit × distance==.
- ==Dispersion modale== : dans une fibre multimode, les rayons prennent des chemins de longueurs différentes. Réduite par la fibre à **gradient d'indice**, supprimée par la ==monomode==.
- ==Dispersion chromatique== : les différentes longueurs d'onde ne vont pas à la même vitesse. Nulle vers 1310 nm dans la fibre standard (G.652).`,
        },
        {
          h: 'Le bilan de puissance',
          body: `**Pertes totales** = (atténuation × longueur) + (nombre d'épissures × perte par épissure) + (nombre de connecteurs × perte par connecteur) + marge.
**Condition** : puissance émise − pertes totales ≥ ==sensibilité du récepteur==.
Exemple : 20 km à 0,35 dB/km = 7 dB ; 4 épissures × 0,1 = 0,4 dB ; 2 connecteurs × 0,5 = 1 dB ; marge 3 dB. Total ==11,4 dB==. Avec un émetteur à 0 dBm et un récepteur à −28 dBm, il reste 16,6 dB : la liaison fonctionne.`,
        },
      ],
      keys: ['Absorption, Rayleigh, courbures, épissures, connecteurs', '850, 1310, 1550 nm ; 1550 = 0,2 dB/km', 'Dispersion modale (multimode) et chromatique', 'Pertes = fibre + épissures + connecteurs + marge', 'Émis − pertes ≥ sensibilité'],
      kind: 'base',
    },
    {
      id: 'b-composants',
      title: 'Composants actifs et multiplexage',
      intro: 'Ce qui émet, reçoit et multiplie la capacité d\'une fibre.',
      sections: [
        {
          h: 'Émetteurs et récepteurs',
          body: `| Émetteur | Usage | Caractéristiques |
|---|---|---|
| ==LED== | multimode, courtes distances | bon marché, spectre large, débit faible |
| ==Laser== (diode laser, VCSEL, DFB) | monomode, longues distances | spectre étroit, puissant, débit élevé |
Récepteurs : ==photodiodes PIN== (simples) et ==photodiodes à avalanche (APD)== (plus sensibles, pour les longues distances). Ils convertissent la lumière en courant électrique.
**Amplificateur optique** : l'==EDFA== (fibre dopée à l'erbium) amplifie directement la lumière autour de 1550 nm, sans repasser en électrique.`,
        },
        {
          h: 'Le multiplexage en longueur d\'onde (WDM)',
          body: `Le ==WDM== fait passer plusieurs longueurs d'onde (« couleurs ») dans la même fibre : chacune est un canal indépendant.
- ==CWDM== (grossier) : jusqu'à 18 canaux espacés de 20 nm. Bon marché, réseaux métropolitains.
- ==DWDM== (dense) : 40 à 160 canaux très rapprochés (0,8 nm ou moins). Réseaux longue distance, capacité de plusieurs Tbit/s.
Un **multiplexeur** combine les longueurs d'onde à l'émission ; un **démultiplexeur** les sépare à la réception. Un ==OADM== insère ou extrait une longueur d'onde en chemin.`,
        },
      ],
      keys: ['LED : multimode, court ; laser : monomode, long', 'Photodiode PIN, APD plus sensible', 'EDFA amplifie à 1550 nm', 'WDM = plusieurs longueurs d\'onde dans une fibre', 'CWDM 18 canaux, DWDM jusqu\'à 160'],
      kind: 'base',
    },
  ],
  flash: [
    ['Unité de l\'atténuation d\'une fibre ?', 'dB/km.'],
    ['Les trois fenêtres de transmission ?', '850 nm, 1310 nm, 1550 nm.'],
    ['Fenêtre la moins atténuée ?', '1550 nm (environ 0,2 dB/km).'],
    ['Qu\'est-ce que la diffusion de Rayleigh ?', 'Une perte due aux petites irrégularités du verre, qui dispersent la lumière.'],
    ['Effet de la dispersion ?', 'Elle élargit les impulsions, qui finissent par se chevaucher.'],
    ['Quelle fibre supprime la dispersion modale ?', 'La fibre monomode.'],
    ['Condition du bilan optique ?', 'Puissance émise − pertes totales ≥ sensibilité du récepteur.'],
    ['LED ou laser pour 40 km ?', 'Laser.'],
    ['Différence photodiode PIN / APD ?', 'L\'APD (à avalanche) est plus sensible, pour les longues distances.'],
    ['Qu\'est-ce qu\'un EDFA ?', 'Un amplificateur optique à fibre dopée à l\'erbium, autour de 1550 nm.'],
    ['Qu\'est-ce que le WDM ?', 'Faire passer plusieurs longueurs d\'onde (canaux) dans une même fibre.'],
    ['Différence CWDM / DWDM ?', 'CWDM : peu de canaux espacés (20 nm). DWDM : beaucoup de canaux très rapprochés.'],
  ],
  qcm: [
    { q: 'Atténuation de 30 km de fibre à 0,2 dB/km :', o: ['0,6 dB', '6 dB', '15 dB', '60 dB'], a: 1, e: '30 × 0,2 = 6 dB.' },
    { q: 'La dispersion modale concerne surtout :', o: ['la monomode', 'la multimode', 'le cuivre', 'le WDM'], a: 1, e: '' },
    { q: 'Le composant qui amplifie la lumière sans conversion électrique :', o: ['APD', 'LED', 'EDFA', 'OADM'], a: 2, e: '' },
    { q: 'Le multiplexage le plus dense :', o: ['TDM', 'CWDM', 'DWDM', 'FDM'], a: 2, e: '' },
    { q: 'Le récepteur le plus sensible :', o: ['photodiode PIN', 'photodiode à avalanche', 'LED', 'VCSEL'], a: 1, e: '' },
  ],
  tf: [
    { s: 'Une courbure trop serrée augmente l\'atténuation.', v: true, why: 'La lumière sort du cœur.' },
    { s: 'La LED est utilisée pour les liaisons monomodes longue distance.', v: false, why: 'On utilise un laser.' },
  ],
  pairs: [['1550 nm', '0,2 dB/km'], ['EDFA', 'Amplificateur optique'], ['DWDM', '160 canaux'], ['APD', 'Photodiode sensible']],
}
export default b
