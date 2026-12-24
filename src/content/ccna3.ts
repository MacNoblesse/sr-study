import type { Subject } from '../types'

const s: Subject = {
  id: 'ccna3',
  title: 'Réseaux et technologies Cisco (CCNA 3)',
  short: 'CCNA 3',
  semester: 'S5',
  ue: 'Réseaux et programmation',
  tags: ['STP', 'EtherChannel', 'HSRP', 'OSPF', 'ACL', 'NAT'],
  format: '2 h · définitions + QCM (+1 / 0) + problème de configuration (VLAN, OSPF, NAT, EIGRP).',
  patterns: [
    { src: 'CC janvier 2023', what: 'QCM de 19 questions : masque générique (wildcard), ACL sortante, EIGRP (4 routes à coût égal), PAgP, HSRP, PVST+, Bridge ID, STP.' },
    { src: 'CC (SR3A/B/C)', what: 'Définir : liaison trunk, port routé, distance administrative, VTP. QCM : DA d\'OSPF (110), priorité HSRP (100), métrique EIGRP.' },
    { src: 'Mars 2021', what: 'Définir : VLAN natif, interface loopback, convergence, système autonome, EtherChannel. QCM VTP, hello HSRP, EtherChannel, pont racine.' },
    { src: 'Problèmes', what: 'Configurer VLAN 10/20, VLAN natif 99, trunks, VLAN de gestion ; OSPF processus 10 zone 0 avec passive-interface ; NAT statique + PAT et ACL.' },
  ],
  chapters: [
    {
      id: 'vlan',
      title: 'VLAN, trunk et VTP',
      intro: 'Segmenter un réseau commuté et faire circuler plusieurs VLAN sur un même lien.',
      sections: [
        {
          h: 'Les notions',
          body: `- **VLAN** : domaine de diffusion logique. Isole les services (ex. VLAN 10 Comptabilité, VLAN 20 Direction).
- **Liaison trunk** : lien qui transporte ==plusieurs VLAN==, chaque trame est étiquetée (norme **802.1Q**).
- **VLAN natif** : le VLAN dont les trames passent ==non étiquetées== sur le trunk (par défaut VLAN 1 ; on le change, ex. 99, par sécurité).
- **VLAN de gestion** : VLAN où l'on place l'adresse IP du commutateur (interface SVI) pour l'administrer à distance.
- **VTP** : protocole Cisco qui ==propage la base des VLAN== d'un serveur VTP vers les clients d'un même domaine. Annonces toutes les **5 minutes** ou à chaque changement.
[[schema:vlan-trunk]]`,
        },
        {
          h: 'Configuration type',
          body: `\`\`\`
S1(config)# vlan 10
S1(config-vlan)# name COMPTA
S1(config)# interface f0/5
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface g0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 99
S1(config)# interface vlan 99
S1(config-if)# ip address 192.168.99.11 255.255.255.0
S1# copy running-config startup-config
\`\`\`
Routage inter-VLAN (router-on-a-stick) : sous-interfaces \`interface g0/0.10\` puis \`encapsulation dot1Q 10\` et une IP par VLAN.`,
        },
      ],
      keys: ['Trunk 802.1Q = plusieurs VLAN étiquetés', 'VLAN natif = non étiqueté', 'VTP propage les VLAN (5 min ou changement)', 'Sauvegarder : copy run start'],
    },
    {
      id: 'stp',
      title: 'Spanning Tree (STP, RSTP, PVST+)',
      intro: 'Empêcher les boucles de couche 2 quand on a des liens redondants.',
      sections: [
        {
          h: 'Principe',
          body: `Le but de STP est d'==empêcher les boucles de couche 2== (tempêtes de broadcast). Il bloque certains ports pour obtenir un arbre.
1. Élection du **pont racine** : le **Bridge ID le plus bas**. Bridge ID = ==priorité + ID système étendu (n° de VLAN, 12 bits) + adresse MAC==. Priorité par défaut 32768 ; à égalité, la **MAC la plus basse** gagne.
2. Chaque autre commutateur choisit un **port racine** (coût le plus bas vers la racine).
3. Sur chaque segment, un **port désigné** ; les autres ports sont **bloqués**.
[[schema:stp]]`,
        },
        {
          h: 'Les variantes',
          body: `| Norme | Instances | Particularité |
|---|---|---|
| STP 802.1D | une seule (CST) | lent (30 à 50 s) |
| RSTP 802.1w | une seule | convergence rapide |
| PVST+ (Cisco) | une par VLAN | ==partage de charge== entre VLAN |
| PVST+ rapide | une par VLAN | RSTP par VLAN |
| MSTP 802.1s | plusieurs VLAN par instance | |
STP et RSTP n'ont qu'une instance pour tout le réseau : le trafic peut être **sous-optimal**.
- **PortFast / ports périphériques (edge)** : ports reliés aux terminaux, passent tout de suite en transfert.
- Forcer la racine : \`spanning-tree vlan 10 root primary\` ou \`spanning-tree vlan 10 priority 0\` (la priorité est un multiple de 4096).`,
        },
      ],
      keys: ['Racine = Bridge ID le plus bas (priorité puis MAC)', 'Bridge ID = priorité + ID système étendu + MAC', 'PVST+ = une instance par VLAN → partage de charge', 'Ports edge = vers les terminaux'],
    },
    {
      id: 'etherchannel',
      title: 'EtherChannel et HSRP',
      intro: 'Agréger des liens et rendre la passerelle redondante.',
      sections: [
        {
          h: 'EtherChannel',
          body: `Regroupe plusieurs liens physiques en ==un seul lien logique== (Port-channel) : plus de bande passante, redondance, et STP ne bloque pas les liens.
- Jusqu'à **8 liens actifs** par EtherChannel.
- Les interfaces doivent avoir la ==même vitesse, le même duplex et les mêmes VLAN== (même mode access/trunk).
- **PAgP** (Cisco) : desirable/desirable ou desirable/auto fonctionnent ; auto/auto ne monte pas.
- **LACP** (IEEE 802.3ad) : active/active ou active/passive.
\`channel-group 1 mode desirable\` (PAgP) ou \`channel-group 1 mode active\` (LACP).
[[schema:etherchannel]]`,
        },
        {
          h: 'HSRP',
          body: `**HSRP** fournit une ==passerelle par défaut redondante== : si le routeur actif tombe, le routeur de secours prend l'IP virtuelle.
- Priorité par défaut **100** ; la plus haute devient active (\`standby 1 priority 110\`).
- Les hello sont envoyés **toutes les 3 secondes** (temps de rétention 10 s).
- \`preempt\` permet au routeur prioritaire de reprendre la main.
[[schema:hsrp]]`,
        },
      ],
      keys: ['EtherChannel : même vitesse, duplex, VLAN ; 8 liens max', 'PAgP desirable/auto ; LACP active/passive', 'HSRP : priorité 100, hello 3 s'],
    },
    {
      id: 'routage',
      title: 'Routage dynamique : OSPF et EIGRP',
      intro: 'Découvrir les réseaux distants et choisir le meilleur chemin.',
      sections: [
        {
          h: 'Notions clés',
          body: `Objectifs d'un protocole de routage dynamique : ==découvrir les réseaux distants== et ==sélectionner le meilleur chemin==, puis maintenir les tables à jour.
- **Distance administrative** : fiabilité d'une source de route. Connecté 0, statique 1, EIGRP 90, OSPF 110, RIP 120. La plus basse gagne.
- **Convergence** : état où tous les routeurs ont une vue cohérente de la topologie.
- **Système autonome (AS)** : ensemble de réseaux sous une même administration. Entre AS on utilise un protocole **EGP** : ==BGP== (entre fournisseurs Internet).
- **Interface loopback** : interface logique toujours active, sert d'ID au routeur et de test.`,
        },
        {
          h: 'OSPF',
          body: `Protocole à état de liens, métrique = coût (basé sur la bande passante). Zone 0 = backbone.
\`\`\`
R1(config)# router ospf 10
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# passive-interface g0/1
R1# show ip route
R1# show ip ospf neighbor
\`\`\`
Le message \`%OSPF-5-ADJCHG ... from LOADING to FULL\` signifie que l'adjacence avec le voisin est ==complètement établie==.
[[schema:ospf-areas]]`,
        },
        {
          h: 'EIGRP',
          body: `Protocole Cisco à vecteur de distance avancé. Métrique composite par défaut = ==bande passante + délai==. DA = 90.
- **Table de topologie** : contient ==tous les itinéraires reçus des voisins== (successeurs et successeurs possibles).
- Par défaut, installe jusqu'à **4 routes à coût égal**.
\`router eigrp 100\` puis \`network 10.0.0.0\`.`,
        },
      ],
      keys: ['DA : connecté 0, statique 1, EIGRP 90, OSPF 110, RIP 120', 'BGP entre AS / fournisseurs', 'LOADING → FULL = adjacence OSPF établie', 'EIGRP : BP + délai, 4 routes à coût égal'],
    },
    {
      id: 'acl-nat',
      title: 'ACL et NAT',
      intro: 'Filtrer le trafic et partager une adresse publique.',
      sections: [
        {
          h: 'ACL et masques génériques',
          body: `- **Masque générique (wildcard)** = 255.255.255.255 − masque. /24 → ==0.0.0.255==, /26 → 0.0.0.63, /27 → 0.0.0.31.
- 0 = le bit doit correspondre, 1 = ignoré.
- **ACL standard** (1-99) : filtre sur la source, à placer près de la destination. **Étendue** (100-199) : source, destination, protocole, port, près de la source.
- Trafic **sortant** (out) : le trafic qui ==quitte le routeur== par l'interface vers la destination.
- Une ACL se termine par un **deny any implicite**.
Exemple : \`access-list 50 permit 192.168.122.128 0.0.0.63\` autorise .128 à .191 ; une source .195 est donc ==rejetée== (deny implicite).
Agréger 192.168.0.0/25 … 192.168.1.192/26 : tout est dans 192.168.0.0/23 → wildcard **0.0.1.255**.`,
        },
        {
          h: 'NAT',
          body: `Le **NAT** traduit des adresses privées en adresse publique. Avantages : économie d'adresses IPv4, masquage du réseau interne.
- **NAT statique** : une IP privée ↔ une IP publique fixe → pour un ==serveur accessible de l'extérieur==.
- **NAT dynamique** : un pool d'adresses publiques.
- **PAT (overload)** : beaucoup de PC derrière ==une seule adresse publique==, distingués par le port.
\`\`\`
ip nat inside source static 192.168.1.5 41.202.10.2
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface s0/0/0 overload
interface g0/0 → ip nat inside ; interface s0/0/0 → ip nat outside
\`\`\`
L'ACL sert ici à ==désigner les adresses internes à traduire==.
[[schema:nat]]`,
        },
      ],
      keys: ['Wildcard = 255.255.255.255 − masque', 'deny any implicite en fin d\'ACL', 'NAT statique pour un serveur, PAT pour les PC', 'L\'ACL du NAT désigne les adresses à traduire'],
    },
  ],
  flash: [
    ['Définir une liaison trunk.', 'Lien entre équipements qui transporte plusieurs VLAN, avec étiquetage 802.1Q.'],
    ['Qu\'est-ce que le VLAN natif ?', 'Le VLAN dont les trames circulent non étiquetées sur un trunk (VLAN 1 par défaut).'],
    ['Qu\'est-ce que VTP ?', 'VLAN Trunking Protocol : propage la configuration des VLAN dans un domaine VTP.'],
    ['Fréquence des annonces VTP ?', 'Toutes les 5 minutes ou lors d\'un changement de configuration des VLAN.'],
    ['Qu\'est-ce qu\'un port routé ?', 'Port physique de commutateur multicouche configuré en interface de couche 3 (no switchport) avec une IP.'],
    ['Définir la distance administrative.', 'Valeur qui indique la fiabilité d\'une source de route ; la plus faible est préférée.'],
    ['DA d\'OSPF, d\'EIGRP, de RIP, d\'une route statique ?', 'OSPF 110, EIGRP 90, RIP 120, statique 1.'],
    ['Définir la convergence.', 'État où tous les routeurs ont des tables de routage cohérentes et complètes.'],
    ['Qu\'est-ce qu\'un système autonome ?', 'Ensemble de réseaux sous une même administration et une même politique de routage.'],
    ['Protocole de routage entre fournisseurs Internet ?', 'BGP (protocole de passerelle extérieure).'],
    ['Qu\'est-ce qu\'une interface loopback ?', 'Interface logique toujours active, utilisée comme ID de routeur et pour les tests.'],
    ['Définir EtherChannel.', 'Agrégation de plusieurs liens physiques en un lien logique (Port-channel).'],
    ['Combinaisons PAgP qui forment un EtherChannel ?', 'desirable/desirable et desirable/auto.'],
    ['Trois paramètres identiques pour un EtherChannel ?', 'Vitesse, duplex, et appartenance VLAN (mode access/trunk).'],
    ['But de HSRP ?', 'Fournir une passerelle par défaut redondante en cas de panne du routeur actif.'],
    ['Priorité HSRP par défaut ?', '100.'],
    ['Intervalle des hello HSRP ?', '3 secondes.'],
    ['But de STP ?', 'Empêcher les boucles de couche 2.'],
    ['Composants du Bridge ID ?', 'Priorité, ID système étendu (VLAN) et adresse MAC.'],
    ['Que contient l\'ID système étendu (12 bits) ?', 'Le numéro de VLAN.'],
    ['Critère si aucune priorité n\'est configurée pour élire la racine ?', 'L\'adresse MAC la plus basse.'],
    ['Avantage de PVST+ ?', 'Une instance par VLAN : partage de charge entre les liens.'],
    ['Comment forcer un commutateur à être racine du VLAN 10 ?', 'spanning-tree vlan 10 root primary (ou priority 0).'],
    ['Ports RSTP reliés aux terminaux ?', 'Ports périphériques (edge, PortFast).'],
    ['Wildcard de 192.168.12.0/24 ?', '0.0.0.255.'],
    ['Métrique composite EIGRP par défaut ?', 'Bande passante et délai.'],
    ['Que contient la table de topologie EIGRP ?', 'Tous les itinéraires reçus des voisins.'],
    ['Routes à coût égal installées par EIGRP par défaut ?', '4.'],
    ['Différence NAT statique et PAT ?', 'Statique : 1 privée ↔ 1 publique (serveur). PAT : plusieurs privées sur une publique grâce aux ports.'],
    ['Commande pour vérifier la table de routage ?', 'show ip route.'],
    ['Commande pour enregistrer la configuration ?', 'copy running-config startup-config (ou write).'],
  ],
  qcm: [
    { q: 'Quel est le masque générique associé au réseau 192.168.12.0/24 ?', o: ['0.0.0.255', '0.0.255.255', '0.0.0.256', '255.255.255.0'], a: 0, e: '255.255.255.255 − 255.255.255.0.' },
    { q: 'Lors de l\'application d\'une ACL, quel trafic est dit sortant ?', o: ['Trafic sans entrée de table', 'Trafic vers l\'IP du routeur', 'Trafic qui quitte le routeur vers la destination', 'Trafic de la source vers le routeur'], a: 2, e: 'Out = ce qui sort par l\'interface.' },
    { q: 'Réseaux 192.168.1.0/25, 192.168.0.0/25, 192.168.0.128/25, 192.168.1.128/26 et 192.168.1.192/26 : wildcard pour une seule entrée ?', o: ['0.0.0.127', '0.0.0.255', '0.0.1.255', '0.0.255.255'], a: 2, e: 'Tout tient dans 192.168.0.0/23.' },
    { q: 'Par défaut, combien de routes à coût égal EIGRP installe-t-il ?', o: ['2', '4', '6', '8'], a: 1, e: 'maximum-paths 4 par défaut.' },
    { q: 'Deux objectifs des protocoles de routage dynamique ?', o: ['Découvrir les réseaux distants', 'Assurer la sécurité', 'Réduire le trafic', 'Sélectionner le meilleur chemin'], a: [0, 3], e: 'Découverte + choix du meilleur chemin.' },
    { q: 'Que contient la table de topologie EIGRP ?', o: ['Le nombre de sauts', 'Tous les itinéraires reçus des voisins', 'L\'ID de zone des voisins', 'L\'état de tous les liens'], a: 1, e: 'L\'état des liens, c\'est OSPF.' },
    { q: 'Protocole de passerelle extérieure entre fournisseurs Internet ?', o: ['EIGRP', 'IS-IS', 'OSPF', 'BGP'], a: 3, e: 'BGP est l\'EGP d\'Internet.' },
    { q: 'Quelle combinaison PAgP établit un EtherChannel ?', o: ['desirable / desirable', 'auto / auto', 'on / desirable', 'auto / on'], a: 0, e: 'desirable/auto marche aussi ; auto/auto non.' },
    { q: 'But de HSRP ?', o: ['Connexion continue en cas de panne d\'un routeur', 'Empêcher un faux pont racine', 'Bloquer les hôtes malveillants', 'Passer un port en transfert immédiat'], a: 0, e: 'Redondance de passerelle.' },
    { q: 'Sans priorité configurée en PVST, quel critère élit la racine ?', o: ['MAC la plus élevée', 'MAC la plus basse', 'IP la plus basse', 'IP la plus élevée'], a: 1, e: 'Priorités égales → MAC la plus basse.' },
    { q: 'Avantage de PVST+ ?', o: ['Sélection automatique de la racine', 'Moins de bande passante', 'Moins de CPU', 'Partage de charge'], a: 3, e: 'Une racine différente par VLAN.' },
    { q: 'Information de l\'ID système étendu de 12 bits ?', o: ['Adresse MAC', 'ID de port', 'ID VLAN', 'Adresse IP'], a: 2, e: '12 bits = 4096 VLAN.' },
    { q: 'Norme STP avec un seul pont racine pour tous les VLAN ?', o: ['802.1D', 'PVST+', 'PVST', 'MST'], a: 0, e: 'CST : une instance commune.' },
    { q: 'Configuration qui garantit qu\'un commutateur sera toujours racine du VLAN 10 ?', o: ['root primary', 'priority 0', 'priority 4096', 'priority 61440'], a: 1, e: '0 est la priorité la plus basse possible (root primary peut être battu).' },
    { q: 'Distance administrative d\'OSPF ?', o: ['120', '100', '110', '90'], a: 2, e: 'OSPF = 110.' },
    { q: 'Priorité HSRP par défaut ?', o: ['120', '100', '150', '180'], a: 1, e: '100.' },
    { q: 'Métrique composite EIGRP par défaut ?', o: ['BP et délai', 'BP seule', 'BP et fiabilité', 'Charge'], a: 0, e: 'K1 et K3 activés.' },
    { q: 'Intervalle des hello HSRP par défaut ?', o: ['5 s', '3 s', '10 s', '30 s'], a: 1, e: 'Hello 3 s, hold 10 s.' },
    { q: 'L\'algorithme STP détermine le pont racine sur :', o: ['la priorité la plus élevée', 'la priorité la plus faible', 'la priorité par défaut', 'l\'adresse IP'], a: 1, e: 'Bridge ID le plus bas.' },
    { q: 'Les annonces VTP sont diffusées :', o: ['toutes les 5 min ou en cas de changement', 'toutes les 5 min', 'en cas de changement seulement', 'toutes les 30 s'], a: 0, e: 'Périodiques + sur changement.' },
  ],
  open: [
    {
      q: 'Définir : VLAN natif, interface loopback, convergence du réseau, système autonome, EtherChannel.',
      pts: 5,
      model: `- **VLAN natif** : VLAN dont les trames traversent un trunk 802.1Q sans étiquette.
- **Interface loopback** : interface virtuelle toujours active, utilisée comme identifiant et pour les tests.
- **Convergence** : moment où tous les routeurs partagent une même vue de la topologie.
- **Système autonome** : ensemble de réseaux sous une même autorité administrative.
- **EtherChannel** : agrégation de plusieurs liens physiques en un lien logique.`,
      keys: ['Non étiqueté', 'Toujours up', 'Tables cohérentes', 'Même administration', 'Agrégation de liens'],
    },
    {
      q: 'Société ABC : NAT et EIGRP. Quel type de NAT pour le serveur ? Pour les PC ? À quoi sert l\'ACL ?',
      pts: 3,
      model: `- **Serveur 1** : **NAT statique**, car il doit être joignable depuis Internet à une adresse publique fixe.
- **PC** : **PAT (NAT overload)**, car il n'y a qu'une adresse publique : les sessions sont distinguées par le port.
- **ACL** : liste de contrôle d'accès qui sélectionne les adresses internes autorisées à être traduites (ex. \`access-list 1 permit 192.168.1.0 0.0.0.255\`).`,
      keys: ['Statique pour le serveur', 'PAT pour les PC', 'L\'ACL désigne le trafic à traduire'],
    },
    {
      q: 'Configurer OSPF (processus 10, zone 0) sur un routeur, avec une interface passive, puis vérifier.',
      pts: 4,
      model: `\`\`\`
R1(config)# router ospf 10
R1(config-router)# network 192.168.10.0 0.0.0.255 area 0
R1(config-router)# network 10.1.1.0 0.0.0.3 area 0
R1(config-router)# passive-interface g0/1
R1# copy running-config startup-config
R1# show ip route
R1# show ip ospf neighbor
\`\`\`
La commande \`passive-interface\` empêche l'envoi des hello vers le LAN tout en annonçant le réseau.`,
      keys: ['router ospf 10', 'network … area 0', 'passive-interface', 'copy run start', 'show ip route'],
    },
  ],
  pairs: [
    ['OSPF', 'DA 110'],
    ['EIGRP', 'DA 90'],
    ['RIP', 'DA 120'],
    ['HSRP', 'Passerelle redondante'],
    ['STP', 'Anti-boucle couche 2'],
    ['VTP', 'Propage les VLAN'],
    ['LACP', 'EtherChannel IEEE'],
    ['BGP', 'Routage entre AS'],
  ],
  order: [
    { title: 'Élection STP', items: ['Élire le pont racine', 'Choisir les ports racines', 'Choisir les ports désignés', 'Bloquer les autres ports'] },
    { title: 'Distance administrative (de la plus fiable à la moins fiable)', items: ['Connecté (0)', 'Statique (1)', 'EIGRP (90)', 'OSPF (110)', 'RIP (120)'] },
  ],
  tf: [
    { s: 'Une ACL se termine par un permit any implicite.', v: false, why: 'C\'est un deny any implicite.' },
    { s: 'auto / auto en PAgP forme un EtherChannel.', v: false, why: 'Il faut au moins un côté desirable.' },
    { s: 'Le pont racine est celui qui a le Bridge ID le plus bas.', v: true, why: 'Priorité puis MAC.' },
    { s: 'OSPF est un protocole à état de liens.', v: true, why: 'Il construit une carte de la topologie (LSDB).' },
    { s: 'Le VLAN natif circule étiqueté sur un trunk.', v: false, why: 'Il circule sans étiquette.' },
    { s: 'Le PAT permet à plusieurs PC de partager une seule adresse publique.', v: true, why: 'Grâce aux numéros de port.' },
    { s: 'La priorité STP doit être un multiple de 4096.', v: true, why: 'À cause de l\'ID système étendu.' },
  ],
  calc: ['wildcard'],
}
export default s
