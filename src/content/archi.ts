import type { Subject } from '../types'

const s: Subject = {
  id: 'archi',
  title: 'Architecture des réseaux avancés',
  short: 'Archi avancée',
  semester: 'S6',
  ue: 'Architecture',
  tags: ['Shannon', 'Supports', 'MTBF', 'MPLS', 'VXLAN', 'SOA / IoT'],
  format: 'CC 1 h · calculs (débit, Shannon, impédance) + QCM (+1 / −1). Rattrapage : questions de cours datacenter.',
  patterns: [
    { src: 'CC 2021-2022', what: 'Débit d\'une source vidéo, formule de Shannon, rapport S/B en dB, impédance d\'un câble, coefficient de vélocité.' },
    { src: 'CC 2021-2022', what: 'QCM TCP/IP : ICMP, plage d\'un /28, classes A/B/C, UDP sans connexion, ARP/RARP, MAC sur 6 octets.' },
    { src: 'Rattrapage juin 2022', what: 'MTBF et MTTR, importance de MPLS, critères de choix d\'un rack, VXLAN vs VLAN, composants d\'un datacenter.' },
    { src: 'QCM IoT / SOA', what: 'M2M, streaming, faible couplage des services, interopérabilité, couches SOA.' },
  ],
  chapters: [
    {
      id: 'transmission',
      title: 'Débit et capacité d\'un canal',
      intro: 'Les calculs qui reviennent à chaque CC.',
      sections: [
        {
          h: 'Débit d\'une source',
          body: `==Débit = nombre de points × bits par point × images par seconde==.
Nombre de bits pour N niveaux : n = log₂ N (32 niveaux → 5 bits ; 256 → 8 bits).
Exemple examen : image 450 × 500 pixels, 32 niveaux, 30 images/s → 450 × 500 × 5 × 30 = ==33,75 Mb/s==.
Débit et rapidité de modulation : D = R × log₂ V (V = valence, nombre d'états).`,
        },
        {
          h: 'Shannon',
          body: `Capacité maximale d'un canal bruité : ==C = W · log₂(1 + S/B)== (W = bande passante en Hz).
Passer des dB au rapport linéaire : ==S/B = 10^(dB/10)==. 30 dB → 1000 ; 35 dB → 3162 ; 40 dB → 10 000.
- 30 dB sur 2 MHz : C = 2·10⁶ × log₂(1001) ≈ ==19,9 Mb/s==.
- Ligne T1 (1,544 Mb/s) sur 50 kHz : log₂(1 + S/B) = 30,88 → S/B = 2³⁰'⁸⁸ − 1 ≈ 1,97·10⁹ ≈ 93 dB.
L'écriture C = 2W log₂(1 + S/B)^½ donne le même résultat.
[[schema:shannon]]`,
        },
        {
          h: 'Supports : impédance et vélocité',
          body: `- **Impédance caractéristique** d'une ligne : ==Z = √(L / C)==. L = 0,5 µH/m, C = 200 pF/m → √(2 500) = **50 Ω**.
- **Coefficient de vélocité** : ==v = 1 / √ε== (ε = permittivité relative du diélectrique). ε = 2,25 → v = 0,667, soit 0,667 × 3·10⁸ = **2·10⁸ m/s**.
- Inversement ε = 1 / v² : v = 0,7 → ε ≈ **2,04**.`,
        },
      ],
      keys: ['D = points × bits × images/s', 'C = W log₂(1 + S/B)', 'S/B = 10^(dB/10)', 'Z = √(L/C) ; v = 1/√ε'],
    },
    {
      id: 'tcpip',
      title: 'Rappels TCP/IP du QCM',
      intro: 'Points rapides souvent piégeux.',
      sections: [
        {
          h: 'Protocoles',
          body: `| Protocole | À retenir |
|---|---|
| IP | ==sans connexion==, couche Internet |
| TCP | orienté connexion (==circuits virtuels==), fiable |
| UDP | ==sans connexion==, rapide |
| ICMP | messages d'erreur et de contrôle (ping, signal d'==encombrement== source quench) |
| ARP | IP → MAC |
| RARP | MAC → IP |
Adresse MAC = ==6 octets== (48 bits).`,
        },
        {
          h: 'Classes et plages',
          body: `- Classe A : 1 à 126 · ==Classe B : 128 à 191== · ==Classe C : 192 à 223== · D (multicast) 224-239.
- 172.16.10.22/28 : bloc de 16 → réseau .16, hôtes ==.17 à .30==, broadcast .31.`,
        },
      ],
      keys: ['IP et UDP sans connexion ; TCP circuits virtuels', 'RARP : MAC → IP', 'B : 128-191 ; C : 192-223', 'MAC = 6 octets'],
    },
    {
      id: 'datacenter',
      title: 'Datacenter et disponibilité',
      intro: 'Les questions de cours du rattrapage.',
      sections: [
        {
          h: 'MTBF, MTTR, disponibilité',
          body: `- **MTBF** (temps moyen entre pannes) = ==temps total de fonctionnement ÷ nombre de pannes==. Mesure la **fiabilité**.
- **MTTR** (temps moyen de réparation) = temps total de réparation ÷ nombre de pannes. Mesure la **maintenabilité**.
- ==Disponibilité = MTBF / (MTBF + MTTR)==.
Exemple : MTBF 1 000 h, MTTR 2 h → 1000/1002 = 99,8 %.
Importance : dimensionner la redondance, les contrats de maintenance (SLA), le stock de pièces.
[[schema:mtbf]]`,
        },
        {
          h: 'Composants et rack',
          body: `Composants d'un datacenter : ==alimentation== (onduleurs, groupes électrogènes), ==refroidissement== (climatisation, allées chaudes/froides), ==baies (racks)== et serveurs, ==réseau et câblage==, ==sécurité physique== (contrôle d'accès, vidéo, détection incendie).
Critères de choix d'un rack : **hauteur en U** (1 U = 4,45 cm, ex. 42 U), **profondeur**, **charge supportée**, **ventilation**, gestion des câbles, sécurité (portes à clé), alimentation (PDU).`,
        },
        {
          h: 'MPLS et VXLAN',
          body: `- **MPLS** : commutation par ==étiquettes (labels)== insérées entre la couche 2 et 3. Les routeurs commutent sur l'étiquette au lieu d'analyser l'IP. Importance : rapidité, **ingénierie de trafic**, **qualité de service**, **VPN MPLS** pour relier les sites d'une entreprise chez un opérateur.
- **VXLAN** : étend un réseau de couche 2 au-dessus d'un réseau de couche 3 (overlay), encapsulé dans ==UDP 4789==.
| | VLAN | VXLAN |
|---|---|---|
| Identifiant | 12 bits | 24 bits (VNI) |
| Nombre | 4 094 | ==16 millions== |
| Portée | un domaine L2 | à travers un réseau IP |
[[schema:vxlan]]`,
        },
      ],
      keys: ['MTBF = fonctionnement ÷ pannes', 'Dispo = MTBF/(MTBF+MTTR)', 'MPLS : labels, QoS, VPN', 'VXLAN : 24 bits, 16 M, UDP 4789'],
    },
    {
      id: 'soa-iot',
      title: 'SOA et IoT',
      intro: 'Architectures orientées services et objets connectés.',
      sections: [
        {
          h: 'SOA',
          body: `Une **architecture orientée services** organise une application en ==services faiblement couplés==, réutilisables, qui communiquent par messages standards (SOAP, REST) souvent via un **ESB**.
- Un service = une fonction logicielle exposée par une interface (souvent un service métier).
- Atouts : ==interopérabilité==, réutilisation, agilité. Limite : ==complexité== (gouvernance, performances).
- Le modèle de référence IBM compte 9 couches (consommateurs, processus métier, services, composants, systèmes opérationnels + intégration, QoS, information, gouvernance).
[[schema:soa]]`,
        },
        {
          h: 'IoT',
          body: `- **IoT** : objets dotés de capteurs et connectés à Internet.
- **M2M** : communication ==machine à machine== sans intervention humaine.
- Réseaux : LoRaWAN, Sigfox, NB-IoT, Zigbee, BLE ; **White-Fi (802.11af)** utilise les espaces blancs TV.
- Architecture en couches : objets/capteurs → passerelle → réseau → plateforme cloud → applications.`,
        },
      ],
      keys: ['SOA : services faiblement couplés, interopérables', 'M2M : sans humain', '802.11af : espaces blancs TV'],
    },
  ],
  flash: [
    ['Formule de Shannon ?', 'C = W · log₂(1 + S/B).'],
    ['Convertir 35 dB en rapport linéaire ?', '10^3,5 ≈ 3162.'],
    ['Débit d\'une image 450×500, 32 niveaux, 30 img/s ?', '450 × 500 × 5 × 30 = 33,75 Mb/s.'],
    ['Capacité à 30 dB sur 2 MHz ?', '≈ 20 Mb/s (2·10⁶ × log₂ 1001).'],
    ['Impédance caractéristique d\'une ligne ?', 'Z = √(L/C).'],
    ['L = 0,5 µH/m, C = 200 pF/m : impédance ?', '50 Ω.'],
    ['Coefficient de vélocité ?', 'v = 1/√ε.'],
    ['Vitesse dans un câble de ε = 2,25 ?', '2·10⁸ m/s (v = 0,667).'],
    ['Protocole qui signale l\'encombrement ?', 'ICMP.'],
    ['Plage d\'hôtes de 172.16.10.22/28 ?', '172.16.10.17 à 172.16.10.30.'],
    ['Plage de la classe B ?', '128 à 191.'],
    ['Taille d\'une adresse MAC ?', '6 octets (48 bits).'],
    ['Que fait RARP ?', 'Trouve l\'adresse IP à partir de l\'adresse MAC.'],
    ['Définir le MTBF.', 'Temps moyen entre pannes = temps de fonctionnement ÷ nombre de pannes.'],
    ['Définir le MTTR.', 'Temps moyen de réparation.'],
    ['Formule de la disponibilité ?', 'MTBF / (MTBF + MTTR).'],
    ['Importance de MPLS ?', 'Commutation rapide par étiquettes, ingénierie de trafic, QoS, VPN d\'opérateur.'],
    ['VXLAN vs VLAN ?', 'VXLAN : ID 24 bits (16 M segments), L2 transporté sur IP/UDP 4789. VLAN : 12 bits (4094).'],
    ['4 critères de choix d\'un rack ?', 'Hauteur (U), profondeur, charge supportée, ventilation (+ câblage, sécurité).'],
    ['4 composants d\'un datacenter ?', 'Alimentation, refroidissement, baies/serveurs, réseau, sécurité physique.'],
    ['Qu\'est-ce que le M2M ?', 'La communication machine à machine sans intervention humaine.'],
    ['Caractéristique clé des services SOA ?', 'Ils sont faiblement couplés.'],
    ['Avantage et limite de SOA ?', 'Interopérabilité / complexité.'],
  ],
  qcm: [
    { q: 'Protocole utilisé pour signaler l\'encombrement :', o: ['ICMP', 'ARP', 'UDP', 'RARP'], a: 0, e: 'Source quench.' },
    { q: 'Plage d\'hôtes de 172.16.10.22/28 :', o: ['.16 à .31', '.17 à .30', '.1 à .14', '.17 à .31'], a: 1, e: 'Réseau .16, broadcast .31.' },
    { q: 'UDP est un protocole :', o: ['orienté connexion', 'sans connexion', 'de routage', 'de couche 2'], a: 1, e: '' },
    { q: 'Une adresse de classe B commence par :', o: ['1 à 126', '128 à 191', '192 à 223', '224 à 239'], a: 1, e: '' },
    { q: 'TCP fonctionne en mode :', o: ['datagramme', 'circuits virtuels', 'diffusion', 'sans connexion'], a: 1, e: 'Connexion établie avant l\'échange.' },
    { q: 'Protocole qui donne l\'IP à partir de la MAC :', o: ['ARP', 'RARP', 'DNS', 'ICMP'], a: 1, e: '' },
    { q: 'S/B = 30 dB correspond à :', o: ['30', '300', '1 000', '10 000'], a: 2, e: '10³.' },
    { q: 'Disponibilité avec MTBF = 999 h et MTTR = 1 h :', o: ['99 %', '99,9 %', '99,99 %', '90 %'], a: 1, e: '999/1000.' },
    { q: 'Nombre de segments possibles avec VXLAN :', o: ['4 094', '65 535', '16 millions', 'illimité'], a: 2, e: '2²⁴.' },
    { q: 'Port UDP de VXLAN :', o: ['4789', '1701', '500', '8472'], a: 0, e: 'IANA 4789.' },
    { q: 'Les services d\'une SOA sont :', o: ['fortement couplés', 'faiblement couplés', 'monolithiques', 'sans interface'], a: 1, e: '' },
    { q: 'Norme Wi-Fi des espaces blancs TV :', o: ['802.11ac', '802.11af', '802.11n', '802.16e'], a: 1, e: 'White-Fi.' },
    { q: 'L\'impédance d\'un câble avec L = 0,5 µH/m et C = 200 pF/m :', o: ['25 Ω', '50 Ω', '75 Ω', '100 Ω'], a: 1, e: '√(0,5e-6/200e-12) = √2500.' },
  ],
  open: [
    {
      q: 'Une ligne de 2 MHz a un rapport S/B de 30 dB. Calculer sa capacité maximale.',
      pts: 2,
      model: `S/B = 10^(30/10) = 1000.
C = W log₂(1 + S/B) = 2·10⁶ × log₂(1001) ≈ 2·10⁶ × 9,97 ≈ **19,9 Mb/s** (≈ 20 Mb/s).`,
      keys: ['Conversion dB', 'Formule', 'Résultat avec unité'],
    },
    {
      q: 'Différence entre VLAN et VXLAN ; importance de MPLS.',
      pts: 4,
      model: `- **VLAN** : segmentation de couche 2 identifiée sur 12 bits (4 094 VLAN), limitée à un domaine commuté.
- **VXLAN** : encapsule les trames L2 dans UDP (port 4789) pour les transporter sur un réseau IP ; identifiant VNI sur 24 bits (16 millions de segments). Adapté aux datacenters et au cloud multi-locataires.
- **MPLS** : commutation par étiquettes ; accélère l'acheminement, permet l'ingénierie de trafic, la qualité de service et les VPN d'entreprise chez l'opérateur.`,
      keys: ['12 vs 24 bits', 'Overlay L2 sur L3', 'Labels', 'QoS / VPN'],
    },
  ],
  pairs: [
    ['Shannon', 'C = W log₂(1+S/B)'],
    ['Impédance', '√(L/C)'],
    ['Vélocité', '1/√ε'],
    ['MTBF', 'Fiabilité'],
    ['MTTR', 'Réparation'],
    ['VXLAN', 'VNI 24 bits'],
    ['MPLS', 'Étiquettes'],
    ['RARP', 'MAC → IP'],
  ],
  order: [
    { title: 'Calcul de Shannon', items: ['Convertir les dB en rapport', 'Ajouter 1', 'Prendre log₂', 'Multiplier par la bande passante'] },
  ],
  tf: [
    { s: 'IP est un protocole orienté connexion.', v: false, why: 'IP est sans connexion.' },
    { s: 'Une forte valeur de MTBF indique un équipement fiable.', v: true, why: '' },
    { s: 'VXLAN transporte des trames de couche 2 sur un réseau IP.', v: true, why: 'Encapsulation UDP.' },
    { s: 'Doubler la bande passante double la capacité de Shannon.', v: true, why: 'C est proportionnelle à W.' },
    { s: 'Une adresse MAC fait 4 octets.', v: false, why: '6 octets.' },
  ],
  calc: ['shannon', 'debit'],
}
export default s
