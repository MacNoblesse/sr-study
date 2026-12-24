import type { Subject } from '../types'

const s: Subject = {
  id: 'mobiles',
  title: 'Réseaux mobiles',
  short: 'Mobiles',
  semester: 'S6',
  ue: 'Communication optique et mobile',
  tags: ['GSM', 'FH', 'Erlang', 'Handover'],
  format: '2 h · 3 exercices de calcul : dimensionnement de transmission, bilan de liaison FH, GSM/trafic.',
  patterns: [
    { src: 'Juin 2021 · Juin 2022', what: 'Nommer les composants d\'un faisceau hertzien (antenne, ODU, IDU) et ressortir les architectures 2G → 4G sur un schéma.' },
    { src: 'Juin 2021 · Rattrapage 2021', what: 'Dimensionner un réseau de transmission par FH : nombre d\'E1 par BTS (S3/3/3, S333+S222), PDH ou SDH, cartes STM-1 sur la BSC.' },
    { src: 'Juin 2021 · Juin 2022', what: 'Bilan de liaison FH à 4, 7 ou 8,4 GHz sur 30 km : perte en espace libre, puissance reçue, seuil de réception, azimut de l\'antenne B.' },
    { src: 'Rattrapage 2021', what: 'Dégagement de l\'ellipsoïde de Fresnel, correction de rotondité (k = 1,33) et hauteur des pylônes.' },
    { src: 'Juin 2022', what: 'Trame TDMA GSM (16 porteuses, 8 IT, 4,615 ms) : nombre de communications simultanées, IT nécessaires pour 64 kb/s.' },
    { src: 'Rattrapage 2022', what: 'Trafic en Erlang (I = A·D/60), plan de numérotation, soft et hard handover.' },
  ],
  chapters: [
    {
      id: 'archi',
      title: 'Architectures 2G, 3G, 4G',
      intro: 'Savoir nommer chaque équipement et chaque interface sur un schéma.',
      sections: [
        {
          h: 'La 2G (GSM) : trois sous-systèmes',
          body: `- **BSS** (sous-système radio) : la **BTS** (station de base, les antennes) et la **BSC** (contrôleur, gère plusieurs BTS et les handovers).
- **NSS** (cœur de réseau) : le **MSC** (commutateur), le **HLR** (base des abonnés), le **VLR** (visiteurs), l'**AuC** (authentification).
- **OSS** : supervision et exploitation.
Interfaces à connaître : ==Um== (radio, mobile ↔ BTS), ==Abis== (BTS ↔ BSC), ==A== (BSC ↔ MSC).
La 2,5G (GPRS) ajoute le **SGSN** et le **GGSN** pour les données en paquets.
[[schema:archi-2g-4g]]`,
        },
        {
          h: 'La 3G (UMTS) puis la 4G (LTE)',
          body: `En 3G, la BTS devient **NodeB** et la BSC devient **RNC** (interface **Iub** entre les deux). Le cœur garde un domaine circuit (MSC) et un domaine paquet (SGSN/GGSN).
En 4G, le réseau devient ==tout IP== : l'**eNodeB** regroupe radio et contrôle (plus de RNC), les eNodeB se parlent par l'interface **X2**. Le cœur **EPC** comprend le **MME** (signalisation, mobilité), le **S-GW** (passerelle de service) et le **P-GW** (sortie vers Internet).`,
        },
      ],
      keys: ['2G : BTS → BSC → MSC (Um, Abis, A)', '3G : NodeB → RNC (Iub) → SGSN/GGSN', '4G : eNodeB → EPC (MME, S-GW, P-GW), tout IP, X2 entre eNodeB'],
    },
    {
      id: 'fh',
      title: 'Faisceaux hertziens',
      intro: 'La liaison radio point à point qui relie les sites (BTS, BSC) quand il n\'y a pas de fibre.',
      sections: [
        {
          h: 'Les composants',
          body: `- **IDU** (InDoor Unit) : le modem/multiplexeur, dans le local technique.
- **Câble coaxial** (ou guide d'onde) entre IDU et ODU.
- **ODU** (OutDoor Unit) : l'émetteur-récepteur radio, fixé derrière l'antenne.
- **Antenne parabolique** : concentre l'énergie, d'où un gain élevé (30 à 45 dBi).
Les deux antennes doivent être en **visibilité directe** et la zone autour du rayon (==1er ellipsoïde de Fresnel==) doit être dégagée.
[[schema:fh-link]]`,
        },
        {
          h: 'Architectures de déploiement',
          body: `- **Point à point** : un bond entre deux sites.
- **En chaîne** : plusieurs bonds successifs (relais).
- **En étoile** : un site central (hub) vers plusieurs sites.
- **En boucle (anneau)** : redondance, si un bond tombe le trafic repart dans l'autre sens.
**Polarisations** possibles : horizontale (H), verticale (V). Utiliser deux polarisations permet de réutiliser la même fréquence (XPIC).`,
        },
        {
          h: 'Plan de fréquences',
          body: `Une bande est divisée en canaux. Chaque liaison utilise une fréquence basse **fn** pour un sens et une fréquence haute **f'n** pour l'autre sens.
La relation est : ==f'n = fn + écart duplex==. Les fréquences basses sont dans la demi-bande inférieure, les hautes dans la demi-bande supérieure, autour de la fréquence centrale f0.
Une station émet en basse et reçoit en haute ; la station d'en face fait l'inverse.`,
        },
      ],
      keys: ['IDU (intérieur) → coaxial → ODU (radio) → antenne', 'Visibilité directe + 1er ellipsoïde de Fresnel dégagé', 'f\'n = fn + écart duplex'],
    },
    {
      id: 'bilan',
      title: 'Bilan de liaison et Fresnel',
      intro: 'Le calcul qui tombe à chaque examen : la puissance reçue suffit-elle ?',
      sections: [
        {
          h: 'La perte en espace libre',
          body: `==L (dB) = 92,4 + 20·log f(GHz) + 20·log d(km)==
Exemple : f = 7 GHz, d = 30 km → 20·log 7 = 16,9 ; 20·log 30 = 29,5 → **L ≈ 138,8 dB**.
Si la distance double, la perte augmente de 6 dB. Elle croît aussi avec la fréquence.`,
        },
        {
          h: 'Le bilan',
          body: `==Pr = Pe − pertes câbles A + Ge − L − absorption + Gr − pertes câbles B==
Avec les valeurs de l'examen (Pe = 46, câbles 0,5 + 0,5, gains 40 + 40, absorption 0,1, L = 138,8) :
Pr = 46 − 0,5 + 40 − 138,8 − 0,1 + 40 − 0,5 = **−13,9 dBm**.
On peut démoduler si **Pr ≥ seuil + marge de fading**. Seuil −68 dBm : marge réelle 54 dB ≫ 6 dB, la liaison passe largement. Seuil −20 dBm : marge ≈ 6 dB, c'est juste à la limite.
[[schema:link-budget]]`,
        },
        {
          h: 'Azimut, Fresnel, rotondité',
          body: `- **Azimut** : l'antenne B vise A, donc ==αB = αA + 180°== (si αA < 180°). αA = 20° → αB = 200° ; αA = 30° → αB = 210°.
- **Rayon du 1er ellipsoïde de Fresnel** en un point : r = 17,32·√(d1·d2 / (f·d)) mètres (d en km, f en GHz).
- **Renflement terrestre** (correction de rotondité) : h = d1·d2 / (12,74·k) mètres. Avec k = 4/3 : h ≈ d1·d2 / 17.
- Hauteur à dégager au-dessus d'un obstacle = hauteur obstacle + renflement + rayon de Fresnel.`,
        },
      ],
      keys: ['L = 92,4 + 20 log f(GHz) + 20 log d(km)', 'Pr = Pe + Ge + Gr − L − pertes', 'Liaison OK si Pr ≥ seuil + marge', 'Azimut B = azimut A + 180°'],
    },
    {
      id: 'transmission',
      title: 'Dimensionner la transmission',
      intro: 'Compter les E1 nécessaires et choisir entre PDH et SDH.',
      sections: [
        {
          h: 'L\'E1 et la hiérarchie',
          body: `Un **E1** = 2,048 Mb/s = 32 IT de 64 kb/s (IT0 synchro, IT16 signalisation, 30 utiles).
- **PDH** : 2, 4, 8, 16 E1 sur un même FH (petites capacités, accès).
- **SDH** : **STM-1 = 155,52 Mb/s = 63 E1**, STM-4 = 252 E1 (grandes capacités, backbone).
La logique nationale : un **backbone** SDH (fibre ou FH haute capacité) relie les grandes villes, des **boucles régionales** en SDH, et l'**accès** aux BTS en PDH.`,
        },
        {
          h: 'Méthode pour un exercice',
          body: `1. Compter les porteuses (TRX) d'une BTS : S3/3/3 = 3 secteurs × 3 TRX = **9 TRX**.
2. Sur l'Abis, une TRX occupe **2 IT** (8 canaux à 16 kb/s). 9 TRX → 18 IT + signalisation → tient dans **1 E1**.
3. Multiplier par le nombre de BTS de la zone : 8 BTS → 8 E1.
4. Choisir : ≤ 16 E1 → PDH (ex. FH 16E1) ; au-delà → **SDH STM-1**. Prévoir les **extensions futures** (ex. +10 BTS → 18 E1 → STM-1).
5. Cartes Abis STM-1 sur la BSC : nombre d'E1 total ÷ 63, arrondi au supérieur.
Pour la 3G en IP (ex. 15 Mb/s par site sur Fast Ethernet), additionner les débits et choisir des cartes GE (1 Gb/s).`,
        },
      ],
      keys: ['E1 = 2,048 Mb/s, 32 IT de 64 kb/s', 'STM-1 = 155,52 Mb/s = 63 E1', '1 TRX = 2 IT sur l\'Abis', 'Toujours arrondir au supérieur et prévoir les extensions'],
    },
    {
      id: 'gsm',
      title: 'GSM, trafic et handover',
      intro: 'TDMA, Erlang et changement de cellule.',
      sections: [
        {
          h: 'Le TDMA du GSM',
          body: `Chaque porteuse (200 kHz) est découpée en une **trame de 4,615 ms** de **8 IT**. Un IT = un canal de parole.
Avec 16 porteuses : 16 × 8 = **128 IT**, donc 128 communications simultanées au maximum (moins les IT de signalisation dans la réalité).
Débit d'un IT ≈ débit de la parole compressée (12 à 13 kb/s). Pour 64 kb/s avec 12 kb/s par IT : 64/12 = 5,3 → **6 IT**.
Deux cellules voisines ne peuvent **pas** utiliser la même fréquence (interférence co-canal) : c'est la réutilisation des fréquences par motifs. Le mobile choisit sa cellule d'après la **puissance reçue** sur la voie balise (BCCH).
[[schema:gsm-tdma]]`,
        },
        {
          h: 'Le trafic en Erlang',
          body: `==I = A × D / 60== (A appels, D durée moyenne en minutes, sur 60 min d'observation). Unité : l'**Erlang**.
- Une ligne à 0,1 E est occupée 0,1 × 60 = **6 minutes par heure**.
- Une ligne occupée sans interruption pendant une heure écoule **1 Erlang**.
- Un abonné ordinaire ≈ 0,1 E : avec 2 500 entrées et chaque multiplex à 1 E, on raccorde 2 500 / 0,1 = 25 000 abonnés (si l'énoncé fait ce raisonnement).`,
        },
        {
          h: 'Le handover',
          body: `- **Hard handover** (GSM) : on coupe l'ancienne liaison avant d'établir la nouvelle. Risques : **micro-coupure**, perte d'appel si la nouvelle cellule n'a pas de canal libre, effet **ping-pong** en bordure.
- **Soft handover** (3G/CDMA) : le mobile est relié aux deux cellules à la fois. Plus sûr, mais il **consomme deux fois les ressources** radio et de transmission.
- Pour garantir une fréquence libre : **réserver des canaux** au handover (canaux de garde) et donner la **priorité** aux handovers sur les nouveaux appels. On peut anticiper le handover grâce aux **mesures** (puissance, qualité) remontées par le mobile.
[[schema:handover]]`,
        },
      ],
      keys: ['Trame GSM : 8 IT, 4,615 ms', 'I = A·D/60 en Erlang', 'Hard = coupure puis connexion ; Soft = deux liens simultanés'],
    },
  ],
  flash: [
    ['Que signifie BTS, BSC, MSC ?', 'Base Transceiver Station (antennes), Base Station Controller (contrôle des BTS), Mobile Switching Center (commutation).'],
    ['Nomme les trois interfaces principales du GSM.', 'Um (mobile ↔ BTS), Abis (BTS ↔ BSC), A (BSC ↔ MSC).'],
    ['Rôle du HLR ?', 'Base de données centrale des abonnés : profil, services, localisation courante.'],
    ['Rôle du VLR ?', 'Base temporaire des abonnés présents dans la zone d\'un MSC.'],
    ['Équivalents 3G de la BTS et de la BSC ?', 'NodeB et RNC.'],
    ['Qu\'est-ce que l\'EPC ?', 'Evolved Packet Core : cœur tout IP de la 4G (MME, S-GW, P-GW).'],
    ['Rôle du MME en 4G ?', 'Signalisation, authentification et gestion de la mobilité des terminaux.'],
    ['Interface entre deux eNodeB ?', 'X2.'],
    ['Que sont IDU et ODU ?', 'IDU : unité intérieure (modem, multiplexage). ODU : unité extérieure (radio), derrière l\'antenne.'],
    ['Formule de la perte en espace libre ?', 'L(dB) = 92,4 + 20 log f(GHz) + 20 log d(km).'],
    ['Formule du bilan de liaison ?', 'Pr = Pe − pertes émission + Ge − L − absorption + Gr − pertes réception.'],
    ['Quand une liaison FH peut-elle être démodulée ?', 'Quand la puissance reçue est supérieure au seuil de réception, avec la marge de fading.'],
    ['Azimut de B si celui de A vaut 30° ?', '210° (A + 180°).'],
    ['Que doit-on dégager entre deux antennes FH ?', 'Le 1er ellipsoïde de Fresnel (en plus de la visibilité directe).'],
    ['Valeur courante du coefficient k ?', 'k = 4/3 ≈ 1,33 (atmosphère standard).'],
    ['Types de polarisation en FH ?', 'Horizontale et verticale (double polarisation possible).'],
    ['Relation entre fn et f\'n ?', 'f\'n = fn + écart duplex.'],
    ['Débit et composition d\'un E1 ?', '2,048 Mb/s, 32 IT de 64 kb/s.'],
    ['Capacité d\'un STM-1 ?', '155,52 Mb/s, soit 63 E1.'],
    ['Que veut dire S3/3/3 ?', 'BTS trisectorielle avec 3 porteuses (TRX) par secteur, soit 9 TRX.'],
    ['Combien d\'IT occupe une TRX sur l\'Abis ?', '2 IT de 64 kb/s (8 canaux à 16 kb/s).'],
    ['Durée d\'une trame TDMA GSM et nombre d\'IT ?', '4,615 ms, 8 IT.'],
    ['Formule de l\'intensité de trafic ?', 'I = A × D / 60 (Erlang), A appels, D durée en minutes.'],
    ['Une ligne à 0,1 E est occupée combien de temps par heure ?', '6 minutes.'],
    ['Différence hard et soft handover ?', 'Hard : on coupe avant de reconnecter. Soft : le mobile reste lié aux deux cellules pendant la transition.'],
    ['Inconvénient du soft handover ?', 'Il consomme deux fois les ressources radio et de transmission.'],
    ['Comment garantir une fréquence libre au handover ?', 'Réserver des canaux de garde et donner la priorité aux handovers.'],
    ['Problèmes du hard handover ?', 'Micro-coupure, perte d\'appel, effet ping-pong.'],
  ],
  qcm: [
    { q: 'Quelle interface relie la BTS à la BSC ?', o: ['Um', 'Abis', 'A', 'Iub'], a: 1, e: 'Abis est entre BTS et BSC ; A entre BSC et MSC.' },
    { q: 'En 4G, quel équipement remplace à la fois NodeB et RNC ?', o: ['MME', 'eNodeB', 'S-GW', 'BSC'], a: 1, e: 'L\'eNodeB intègre les fonctions radio et contrôle.' },
    { q: 'Combien d\'E1 contient un STM-1 ?', o: ['16', '32', '63', '64'], a: 2, e: 'STM-1 = 155,52 Mb/s = 63 E1.' },
    { q: 'Perte en espace libre pour f = 7 GHz, d = 30 km ?', o: ['≈ 120 dB', '≈ 139 dB', '≈ 152 dB', '≈ 92 dB'], a: 1, e: '92,4 + 16,9 + 29,5 ≈ 138,8 dB.' },
    { q: 'Si la distance d\'un FH double, la perte en espace libre…', o: ['double', 'augmente de 3 dB', 'augmente de 6 dB', 'ne change pas'], a: 2, e: '20·log 2 ≈ 6 dB.' },
    { q: 'L\'azimut de A vaut 20°. Celui de B vaut :', o: ['20°', '160°', '200°', '340°'], a: 2, e: 'B vise A : 20 + 180 = 200°.' },
    { q: 'Une trame TDMA GSM dure :', o: ['1 ms', '4,615 ms', '10 ms', '20 ms'], a: 1, e: '8 IT de 577 µs.' },
    { q: 'Avec 16 porteuses, combien de communications simultanées au maximum ?', o: ['16', '64', '128', '256'], a: 2, e: '16 × 8 IT = 128.' },
    { q: 'L\'unité de l\'intensité de trafic est :', o: ['le bit/s', 'le Hertz', 'l\'Erlang', 'le décibel'], a: 2, e: 'I = A·D/60 en Erlang.' },
    { q: 'Le soft handover est typique de :', o: ['GSM', 'UMTS (CDMA)', 'Ethernet', 'Wi-Fi'], a: 1, e: 'En CDMA, le mobile peut être lié à plusieurs NodeB.' },
    { q: 'Quel élément d\'un FH est placé à l\'intérieur du local technique ?', o: ['ODU', 'IDU', 'Antenne', 'Pylône'], a: 1, e: 'IDU = InDoor Unit.' },
    { q: 'Quel équipement 2G gère les handovers entre ses BTS ?', o: ['MSC', 'HLR', 'BSC', 'AuC'], a: 2, e: 'La BSC contrôle les BTS et les handovers intra-BSC.' },
    { q: 'Une BTS S3/3/3 compte :', o: ['3 TRX', '6 TRX', '9 TRX', '27 TRX'], a: 2, e: '3 secteurs × 3 TRX.' },
    { q: 'Le GGSN sert à :', o: ['la voix', 'relier le réseau paquet à Internet', 'authentifier', 'gérer la radio'], a: 1, e: 'Gateway GPRS Support Node : passerelle vers les réseaux de données.' },
    { q: 'Valeur standard du facteur k ?', o: ['1', '4/3', '2/3', '3'], a: 1, e: 'Rayon terrestre équivalent = k·R0 avec k = 4/3.' },
  ],
  open: [
    {
      q: 'Rappeler la logique de configuration nationale d\'un réseau de transmission par FH.',
      pts: 2,
      model: `Le réseau est hiérarchisé en trois niveaux :
- un **backbone national** à grande capacité (SDH STM-1/STM-4, fibre ou FH) qui relie les grandes villes et les MSC ;
- des **boucles régionales** SDH qui relient les BSC et protègent le trafic (sécurisation en anneau) ;
- un **réseau d'accès** en PDH (E1) qui raccorde les BTS en étoile ou en chaîne.`,
      keys: ['Backbone SDH', 'Boucles régionales sécurisées', 'Accès PDH vers les BTS'],
    },
    {
      q: '8 stations GSM S3/3/3. Combien de liens E1 par BTS, combien pour la zone, et quelle solution PDH ou SDH ?',
      pts: 4,
      model: `- S3/3/3 = 9 TRX. Une TRX prend 2 IT sur l'Abis → 18 IT + signalisation < 30 IT utiles → **1 E1 par BTS**.
- Zone : 8 BTS × 1 E1 = **8 E1**.
- 8 E1 ≈ 16 Mb/s : une liaison **PDH 16E1** suffit et laisse de la marge.
- Avec 10 BTS de plus (18 E1), on dépasse 16 E1 → passer en **SDH STM-1** (63 E1).`,
      keys: ['9 TRX × 2 IT', '1 E1 par BTS', '8 E1 au total', 'PDH ≤ 16 E1, sinon STM-1'],
    },
    {
      q: 'Liaison FH à 7 GHz sur 30 km (Pe = 46, Ge = Gr = 40, câbles 0,5 dB chacun, absorption 0,1 dB). Calculer L, Pr, et dire si on démodule avec un seuil de −68 dBm.',
      pts: 5,
      model: `- L = 92,4 + 20 log 7 + 20 log 30 = 92,4 + 16,9 + 29,5 = **138,8 dB**.
- Pr = 46 − 0,5 + 40 − 138,8 − 0,1 + 40 − 0,5 = **−13,9 dBm**.
- Marge = Pr − seuil = −13,9 − (−68) = 54,1 dB > 6 dB de marge de fading : **oui, on démodule**.`,
      keys: ['Formule de L', 'Bilan avec tous les termes', 'Comparaison au seuil + marge'],
    },
    {
      q: 'Expliquer le soft et le hard handover, et les problèmes du hard handover.',
      pts: 4,
      model: `- **Hard** : le mobile quitte la fréquence de l'ancienne cellule à un instant précis pour passer sur la nouvelle (break before make). Problèmes : coupure brève, perte d'appel si aucun canal libre, ping-pong entre cellules.
- **Soft** : le mobile commence à travailler avec la nouvelle cellule tout en gardant l'ancienne (make before break). Plus fiable, mais consomme deux fois les ressources.
- Solution : réserver des canaux pour les handovers, et anticiper grâce aux mesures de puissance remontées par le mobile.`,
      keys: ['Définition hard', 'Définition soft', 'Coupure, perte, ping-pong', 'Canaux de garde / anticipation'],
    },
  ],
  pairs: [
    ['BTS', 'Station de base radio'],
    ['BSC', 'Contrôleur de stations'],
    ['MSC', 'Commutateur du cœur'],
    ['HLR', 'Base des abonnés'],
    ['RNC', 'Contrôleur radio 3G'],
    ['MME', 'Mobilité et signalisation 4G'],
    ['ODU', 'Radio extérieure du FH'],
    ['Erlang', 'Unité de trafic'],
  ],
  order: [
    { title: 'Du mobile vers le cœur 2G', items: ['Mobile (MS)', 'BTS', 'BSC', 'MSC'] },
    { title: 'Chaîne d\'un faisceau hertzien (émission)', items: ['IDU', 'Câble coaxial', 'ODU', 'Antenne'] },
    { title: 'Méthode de dimensionnement', items: ['Compter les TRX', 'IT par TRX', 'E1 par BTS', 'E1 de la zone', 'Choisir PDH ou SDH'] },
  ],
  tf: [
    { s: 'En 4G, la voix passe par un MSC à commutation de circuits.', v: false, why: 'La 4G est tout IP (VoLTE).' },
    { s: 'Un E1 transporte 2,048 Mb/s.', v: true, why: '32 × 64 kb/s.' },
    { s: 'Deux cellules adjacentes peuvent utiliser la même fréquence sans problème.', v: false, why: 'Il y aurait des interférences co-canal.' },
    { s: 'L\'azimut de l\'antenne B est égal à celui de A.', v: false, why: 'Il est décalé de 180°.' },
    { s: 'Le soft handover consomme plus de ressources que le hard handover.', v: true, why: 'Deux liaisons sont actives en même temps.' },
    { s: 'La perte en espace libre augmente avec la fréquence.', v: true, why: 'Terme 20 log f.' },
    { s: 'Une ligne occupée pendant toute une heure écoule 60 Erlang.', v: false, why: 'Elle écoule 1 Erlang.' },
    { s: 'L\'IDU est fixée derrière l\'antenne, sur le pylône.', v: false, why: 'C\'est l\'ODU ; l\'IDU est à l\'intérieur.' },
  ],
  calc: ['fspl', 'budget', 'erlang', 'tdma'],
}
export default s
