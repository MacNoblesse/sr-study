import type { Subject } from '../types'

const s: Subject = {
  id: 'fibre',
  title: 'Fibre optique',
  short: 'Fibre',
  semester: 'S6',
  ue: 'Communication optique et mobile',
  tags: ['FTTH', 'PON', 'Monomode', 'Épissure'],
  format: '45 min · QCM de 15 questions (réponse fausse −0,5) + un exercice de schéma FTTH.',
  patterns: [
    { src: 'Rattrapage 2021', what: 'QCM : pose des câbles, perte d\'une épissure, coupleurs dans le PON, PFO, schéma de distribution, amorce, répéteur.' },
    { src: 'Rattrapage 2021', what: 'Diamètre du cœur monomode (9 µm), fibre G.657 en FTTH, indice de réfraction, lumière monochromatique.' },
    { src: 'Rattrapage 2021', what: 'Expliquer avec un schéma le déploiement FTTH du local technique jusqu\'à l\'abonné, et citer 4 applications.' },
  ],
  chapters: [
    {
      id: 'principe',
      title: 'Principe et types de fibres',
      intro: 'Pourquoi la lumière reste dans le cœur, et comment on classe les fibres.',
      sections: [
        {
          h: 'Réflexion totale',
          body: `La fibre est un fil de verre (silice) : un **cœur** d'indice n1 entouré d'une **gaine** d'indice n2 plus faible. La lumière qui arrive avec un angle suffisant est **réfléchie totalement** à l'interface et avance par rebonds.
- **Indice de réfraction** : ==n = c / v== (vitesse de la lumière dans le vide ÷ vitesse dans le milieu). C'est la valeur qui intervient dans la loi de Snell-Descartes n1·sin i1 = n2·sin i2.
- **Ouverture numérique** : ON = √(n1² − n2²), elle mesure l'angle d'acceptance.
- Une lumière **monochromatique** est caractérisée par une seule fréquence (ou longueur d'onde).
[[schema:fiber-structure]]`,
        },
        {
          h: 'Monomode et multimode',
          body: `| Type | Cœur | Source | Usage |
|---|---|---|---|
| Monomode (OS1, OS2, G.652, G.657) | ==9 µm== | laser 1310 / 1550 nm | longues distances, FTTH |
| Multimode (OM1 à OM5) | 50 ou 62,5 µm | LED/VCSEL 850 nm | courtes distances, datacenter |
La gaine fait toujours **125 µm**. La fibre la plus utilisée en FTTH est la ==G.657== (insensible aux courbures, pratique dans les immeubles).`,
        },
        {
          h: 'Avantages',
          body: `- ==Insensible aux interférences électromagnétiques== (pas de courant électrique).
- Très haut débit et faible atténuation (≈ 0,2 dB/km à 1550 nm).
- Légère, pas d'échauffement, difficile à pirater.
Inconvénients : coût d'installation, fragilité, soudure délicate.`,
        },
      ],
      keys: ['Réflexion totale car n1 > n2', 'Monomode : cœur 9 µm ; multimode : 50/62,5 µm ; gaine 125 µm', 'FTTH : fibre G.657', 'n = c / v'],
    },
    {
      id: 'ftth',
      title: 'Réseau FTTH et PON',
      intro: 'Comment la fibre arrive jusqu\'à l\'abonné.',
      sections: [
        {
          h: 'Les maillons du réseau',
          body: `- **NRO** (Nœud de Raccordement Optique) : le central, avec l'**OLT** (équipement actif de l'opérateur).
- **Transport** : câbles de forte capacité du NRO vers les **SRO/PM** (sous-répartiteur, point de mutualisation).
- **Distribution** : du PM vers les **PBO** (Point de Branchement Optique, boîtier d'étage ou en façade).
- **Branchement** : du PBO jusqu'à la **PTO** (prise terminale) chez l'abonné, où se branche l'**ONT** (la box).
Le **PFO / point de jonction** relie deux tronçons, par exemple transport et distribution.
[[schema:ftth]]`,
        },
        {
          h: 'L\'architecture PON',
          body: `**PON** = Passive Optical Network : entre l'OLT et l'ONT il n'y a ==aucun équipement alimenté==. Des **coupleurs** (splitters) divisent le signal d'une fibre vers plusieurs abonnés : jusqu'à **64 clients** par fibre (1:32 ou 1:64).
Les coupleurs se trouvent donc dans l'architecture **PON** (point-multipoint), pas dans le point à point (P2P).
Technologies : GPON (2,5 Gb/s descendant), XGS-PON (10 Gb/s).`,
        },
        {
          h: 'Applications de la FTTH',
          body: `- Internet très haut débit
- IPTV et vidéo à la demande
- Téléphonie sur IP (VoIP)
- Télétravail, visioconférence, cloud
- Interconnexion d'entreprises, vidéosurveillance
Au Cameroun, les programmes très haut débit fixe des opérateurs reposent sur la **FTTH**.`,
        },
      ],
      keys: ['NRO (OLT) → SRO/PM → PBO → PTO → ONT', 'PON : passif, coupleurs jusqu\'à 64 clients', 'Coupleurs = architecture PON'],
    },
    {
      id: 'pose',
      title: 'Pose, raccordement et mesures',
      intro: 'Ce qui se passe sur le terrain.',
      sections: [
        {
          h: 'Modes de pose',
          body: `- **En conduite / fourreau** (souterrain) : câbles protégés dans des conduites, regards et chambres.
- **En aérien** : sur poteaux (câbles autoportés).
- **En façade** et **dans les gaines d'immeubles** (colonnes montantes).
- **En pleine terre** : câbles armés enterrés directement.
Le **schéma de câble de distribution** représente les câbles qui relient les **répartiteurs (RE/SR) aux points de distribution**.`,
        },
        {
          h: 'Épissures et connecteurs',
          body: `- **Épissure par fusion** : on soude deux fibres à l'arc électrique. Perte typique ==0,1 à 0,2 dB== (on accepte jusqu'à ~0,3 dB).
- **Épissure mécanique** : plus rapide, perte plus forte (~0,3 à 0,5 dB).
- **Connecteurs** : SC, LC, FC, ST ; polissage UPC (bleu) ou APC (vert, en FTTH). Perte ≈ 0,3 à 0,5 dB.
- **Répéteur / amplificateur** optique : il **amplifie et resynchronise** (régénère) le signal sur de longues distances.`,
        },
        {
          h: 'Mesures',
          body: `- **Photomètre + source** : mesure de la perte totale du lien (dB).
- **Réflectomètre OTDR** : envoie des impulsions et analyse la lumière renvoyée ; il localise les épissures, connecteurs, coupures et donne la longueur.
**Budget optique** = somme des pertes (km × atténuation + épissures + connecteurs + coupleur). Il doit rester inférieur à la puissance disponible entre l'émetteur et la sensibilité du récepteur.`,
        },
      ],
      keys: ['Épissure fusion ≈ 0,1–0,2 dB', 'OTDR localise les défauts', 'Répéteur : amplifie et resynchronise'],
    },
  ],
  flash: [
    ['Pourquoi la lumière reste-t-elle dans le cœur ?', 'Par réflexion totale, car l\'indice du cœur n1 est supérieur à celui de la gaine n2.'],
    ['Que signifie l\'indice de réfraction ?', 'n = c / v : rapport entre la vitesse de la lumière dans le vide et dans le milieu.'],
    ['Diamètre du cœur d\'une fibre monomode ?', '9 µm (gaine 125 µm).'],
    ['Diamètres de cœur en multimode ?', '50 µm ou 62,5 µm.'],
    ['Fibre la plus utilisée en FTTH ?', 'G.657, peu sensible aux courbures.'],
    ['Que caractérise une lumière monochromatique ?', 'Une seule fréquence (une seule longueur d\'onde).'],
    ['Principal avantage de la fibre face au cuivre ?', 'Insensibilité aux interférences électromagnétiques, très haut débit, faible atténuation.'],
    ['Que signifie FTTH ?', 'Fiber To The Home : fibre jusqu\'au domicile de l\'abonné.'],
    ['Que signifie PON ?', 'Passive Optical Network : aucun équipement alimenté entre l\'OLT et l\'ONT.'],
    ['Combien de clients au maximum par coupleur optique ?', '64 (coupleurs 1:32 ou 1:64).'],
    ['Dans quelle architecture trouve-t-on des coupleurs ?', 'Dans le PON (point-multipoint).'],
    ['Que sont OLT et ONT ?', 'OLT : terminal de ligne côté opérateur (NRO). ONT : terminal côté abonné (box).'],
    ['Ordre des éléments d\'un réseau FTTH ?', 'NRO → SRO/PM → PBO → PTO → ONT.'],
    ['Que mesure un OTDR ?', 'La lumière rétrodiffusée : il localise épissures, connecteurs et coupures et donne la longueur.'],
    ['Perte typique d\'une épissure par fusion ?', 'Environ 0,1 à 0,2 dB.'],
    ['Rôle d\'un répéteur optique ?', 'Amplifier et resynchroniser (régénérer) le signal sur longue distance.'],
    ['Qu\'est-ce que le PBO ?', 'Point de Branchement Optique : boîtier où l\'on raccorde le câble de branchement de l\'abonné.'],
    ['Que représente le schéma de câble de distribution ?', 'Les câbles reliant les répartiteurs (RE/SR) aux points de distribution.'],
    ['Différence connecteur UPC et APC ?', 'APC : polissage en angle (vert), moins de réflexion, utilisé en FTTH. UPC : bleu.'],
    ['Atténuation typique d\'une fibre monomode à 1550 nm ?', 'Environ 0,2 dB/km.'],
    ['Citer 4 applications de la FTTH.', 'Internet THD, IPTV/VOD, VoIP, télétravail et cloud.'],
    ['À quoi sert une carte réseau ?', 'Elle donne à l\'hôte l\'accès au média de transmission.'],
  ],
  qcm: [
    { q: 'Diamètre du cœur d\'une fibre monomode ?', o: ['62,5 µm', '3 nm', '9 µm', '9 nm'], a: 2, e: 'Monomode : 9 µm ; la gaine fait 125 µm.' },
    { q: 'Dans quelle architecture retrouve-t-on des coupleurs ?', o: ['P2P', 'Point à point', 'PON', 'Anneau'], a: 2, e: 'Le PON est point-multipoint grâce aux coupleurs.' },
    { q: 'Perte moyenne acceptée pour une épissure ?', o: ['0,4 dB', '2 dBm', '0,2 dB', '2 dB'], a: 2, e: 'Fusion : 0,1 à 0,2 dB en pratique.' },
    { q: 'Fibre la plus utilisée dans les déploiements FTTH ?', o: ['G.657', 'OS2', 'OM1', 'OM2 et OM3'], a: 0, e: 'G.657 supporte les petits rayons de courbure.' },
    { q: 'Avantage de la fibre :', o: ['Peu coûteuse', 'Facile à installer', 'Insensible aux interférences électromagnétiques', 'Utilise l\'électricité'], a: 2, e: 'Le signal est lumineux, pas électrique.' },
    { q: 'Rôle d\'un coupleur optique ?', o: ['Envoyer le signal plus vite', 'Associer plusieurs clients (64 max) à une seule fibre', 'Réduire les pertes', 'Coupler un LAN à un réseau optique'], a: 1, e: 'Un splitter divise une fibre vers 32 ou 64 abonnés.' },
    { q: 'Une lumière monochromatique est caractérisée par :', o: ['sa fréquence', 'son indice de réfraction', 'son indice de réflexion', 'son support'], a: 0, e: 'Une seule fréquence / longueur d\'onde.' },
    { q: 'Rôle d\'un répéteur dans un réseau optique ?', o: ['Fonctions d\'un amplificateur ondulé', 'Répéter le trafic', 'Amplifier et resynchroniser les signaux', 'Connecter un LAN'], a: 2, e: 'Il régénère le signal.' },
    { q: 'L\'indice de réfraction correspond à :', o: ['le rapport c/v de la vitesse de la lumière', 'la qualité de la gaine', 'un numéro de fabrication', 'la variation de la lumière'], a: 0, e: 'n = c / v, utilisé dans Snell-Descartes.' },
    { q: 'Le premier élément actif côté opérateur dans un FTTH est :', o: ['ONT', 'OLT', 'PBO', 'PTO'], a: 1, e: 'L\'OLT est au NRO.' },
    { q: 'L\'équipement qui localise une coupure de fibre est :', o: ['un multimètre', 'un OTDR', 'un photomètre seul', 'un switch'], a: 1, e: 'Le réflectomètre donne la distance du défaut.' },
    { q: 'Le programme très haut débit fixe d\'un opérateur repose sur :', o: ['FTTH', 'ADSL', 'FTTC', 'VDSL'], a: 0, e: 'Le très haut débit fixe = fibre jusqu\'à l\'abonné.' },
  ],
  open: [
    {
      q: 'Expliquer avec un schéma le déploiement d\'un réseau FTTH, du local technique jusqu\'aux terminaux. Donner 4 applications.',
      pts: 5,
      model: `**Schéma** : NRO (OLT) → câble de transport → SRO / point de mutualisation (coupleur) → câble de distribution → PBO → câble de branchement → PTO → ONT (box) → terminaux (PC, TV, téléphone).
- Au **NRO**, l'OLT envoie le signal optique.
- Le **coupleur** divise le signal vers 32 ou 64 abonnés (architecture PON passive).
- Le **PBO** permet de raccorder chaque logement.
- Chez l'abonné, l'**ONT** convertit le signal optique en Ethernet / Wi-Fi.
**Applications** : Internet très haut débit, IPTV, VoIP, vidéosurveillance / cloud.`,
      keys: ['NRO/OLT', 'Coupleur (PON)', 'PBO puis PTO', 'ONT chez l\'abonné', '4 applications'],
    },
    {
      q: 'Comparer fibre monomode et fibre multimode.',
      pts: 3,
      model: `| | Monomode | Multimode |
|---|---|---|
| Cœur | 9 µm | 50 / 62,5 µm |
| Source | Laser | LED / VCSEL |
| Distance | dizaines de km | quelques centaines de m |
| Usage | opérateurs, FTTH | LAN, datacenter |`,
      keys: ['Diamètre du cœur', 'Source lumineuse', 'Distance', 'Usage'],
    },
  ],
  pairs: [
    ['NRO', 'Central optique (OLT)'],
    ['PBO', 'Boîtier de branchement'],
    ['PTO', 'Prise chez l\'abonné'],
    ['ONT', 'Box de l\'abonné'],
    ['OTDR', 'Localise les défauts'],
    ['Coupleur', 'Divise vers 64 clients'],
    ['G.657', 'Fibre FTTH'],
    ['9 µm', 'Cœur monomode'],
  ],
  order: [
    { title: 'Du central à l\'abonné', items: ['NRO', 'SRO / PM', 'PBO', 'PTO', 'ONT'] },
    { title: 'De l\'intérieur vers l\'extérieur de la fibre', items: ['Cœur', 'Gaine', 'Revêtement', 'Gaine de protection'] },
  ],
  tf: [
    { s: 'Dans un PON, un équipement alimenté se trouve entre l\'OLT et l\'ONT.', v: false, why: 'PON = passif.' },
    { s: 'La gaine a un indice de réfraction plus élevé que le cœur.', v: false, why: 'C\'est l\'inverse : n1 (cœur) > n2 (gaine).' },
    { s: 'La fibre monomode est utilisée pour les longues distances.', v: true, why: 'Faible dispersion, laser.' },
    { s: 'Une épissure par fusion perd en général moins qu\'une épissure mécanique.', v: true, why: '≈ 0,1 dB contre ≈ 0,3–0,5 dB.' },
    { s: 'La fibre est sensible aux perturbations électromagnétiques.', v: false, why: 'Elle transporte de la lumière.' },
    { s: 'Un coupleur peut desservir jusqu\'à 64 clients.', v: true, why: 'Coupleurs 1:32 ou 1:64.' },
  ],
}
export default s
