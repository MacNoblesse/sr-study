import type { Subject } from '../types'

const s: Subject = {
  id: 'structuration',
  title: 'Modèle de structuration des réseaux',
  short: 'Structuration',
  semester: 'S6',
  ue: 'Architecture',
  tags: ['OSI', 'TCP/IP', 'Ethernet', 'Codage', 'Commutation'],
  format: '2 h · questions de cours (définitions, rôles des couches) + tableau comparatif de technologies.',
  patterns: [
    { src: 'Mars 2021', what: 'Définir un réseau, ses caractéristiques fonctionnelles ; rôle des couches 6, 4 et 2 ; protocole routable et exemple.' },
    { src: 'Mars 2021', what: 'Rôle du préambule (amorce) de la trame Ethernet ; codage du canal en couche 1.' },
    { src: 'Mars 2021', what: 'Tableau 1000Base-T / 802.11b : topologie, support, connecteur, débit, distance, codage.' },
    { src: 'Mars 2021', what: 'Deux mesures de sécurité Wi-Fi ; protocoles de TCP/IP et IPX/SPX placés dans l\'OSI ; commutation et ses types.' },
  ],
  chapters: [
    {
      id: 'osi',
      title: 'Le modèle OSI et TCP/IP',
      intro: 'Sept couches, un rôle chacune.',
      sections: [
        {
          h: 'Réseau : définition',
          body: `Un **réseau informatique** est un ensemble d'équipements reliés entre eux par des supports de transmission afin de ==partager des ressources et d'échanger des informations==.
Caractéristiques fonctionnelles : ==débit==, ==fiabilité== (taux d'erreur), ==disponibilité==, ==sécurité==, temps de réponse (latence), étendue (PAN, LAN, MAN, WAN), topologie.`,
        },
        {
          h: 'Les couches',
          body: `| N° | Couche | Rôle | Unité |
|---|---|---|---|
| 7 | Application | services aux utilisateurs (HTTP, FTP) | données |
| 6 | Présentation | ==format, codage, chiffrement, compression== | données |
| 5 | Session | ouvrir, gérer, fermer le dialogue | données |
| 4 | Transport | ==bout en bout : segmentation, fiabilité, contrôle de flux, ports== | segment |
| 3 | Réseau | adressage logique et ==routage== | paquet |
| 2 | Liaison | ==trames, adressage MAC, détection d'erreurs (FCS), accès au support== | trame |
| 1 | Physique | transmission des bits, ==codage du signal== | bit |
[[schema:osi-tcpip]]`,
        },
        {
          h: 'Protocoles routables et piles',
          body: `Un **protocole routable** possède un ==adressage logique à deux niveaux (réseau + hôte)== qui permet de le faire passer d'un réseau à un autre par des routeurs. Ex. **IP**, IPX. NetBEUI ne l'est pas.
| OSI | TCP/IP | IPX/SPX (Novell) |
|---|---|---|
| 7-5 | HTTP, FTP, SMTP, DNS | NCP, SAP |
| 4 | TCP, UDP | SPX |
| 3 | IP, ICMP, ARP | IPX, RIP |
| 2-1 | Ethernet, Wi-Fi | Ethernet, Token Ring |`,
        },
      ],
      keys: ['Couche 6 : format, chiffrement, compression', 'Couche 4 : bout en bout, fiabilité', 'Couche 2 : trames MAC', 'Routable = adresse réseau + hôte (IP)'],
    },
    {
      id: 'ethernet',
      title: 'Ethernet et codage',
      intro: 'La trame et la façon dont les bits deviennent un signal.',
      sections: [
        {
          h: 'La trame Ethernet',
          body: `Préambule (7 o) · SFD (1 o) · MAC destination (6) · MAC source (6) · Type/Longueur (2) · Données (46 à 1500) · FCS (4).
Le **préambule (amorce)** est une suite de 1 et 0 alternés qui permet au récepteur de ==se synchroniser== sur l'horloge de l'émetteur ; le **SFD** (10101011) signale le début de la trame.
Le **FCS** (CRC) détecte les erreurs.
[[schema:ethernet-frame]]`,
        },
        {
          h: 'Codage du canal',
          body: `La couche 1 transforme les bits en signal :
- **NRZ** : un niveau pour 1, un autre pour 0 (problème de synchronisation sur les longues suites).
- **Manchester** : ==transition au milieu de chaque bit== (10Base-T) : auto-synchronisant.
- **4B/5B** (100Base-TX avec MLT-3), **8B/10B** (fibre Gigabit) : ajout de bits pour garantir des transitions.
- **PAM-5** : 5 niveaux, utilisé par 1000Base-T.`,
        },
        {
          h: 'Tableau comparatif',
          body: `| | 1000Base-T | 802.11b |
|---|---|---|
| Topologie | étoile physique (bus logique) | sans fil, infrastructure ou ad hoc |
| Support | paire torsadée cat 5e, 4 paires | ondes radio 2,4 GHz |
| Connecteur | RJ45 | antenne |
| Débit | 1 Gb/s | 11 Mb/s |
| Distance | 100 m | ≈ 30 à 100 m |
| Codage | PAM-5 | DSSS / CCK |
| Accès | CSMA/CD (full duplex en pratique) | CSMA/CA |`,
        },
      ],
      keys: ['Préambule = synchronisation', 'Manchester : transition au milieu du bit', '1000Base-T : cat 5e, RJ45, 100 m, PAM-5', '802.11b : 2,4 GHz, 11 Mb/s, DSSS'],
    },
    {
      id: 'commutation',
      title: 'La commutation',
      intro: 'Comment faire circuler l\'information dans un réseau maillé.',
      sections: [
        {
          h: 'Les types',
          body: `La **commutation** est le mécanisme qui ==établit un chemin ou aiguille les données== entre deux points à travers les nœuds d'un réseau.
| Type | Principe | Exemple |
|---|---|---|
| Circuits | chemin physique réservé pendant toute la communication | ==RTC== (téléphone) |
| Messages | message entier stocké puis retransmis | télégraphe, messagerie |
| Paquets | données découpées en paquets acheminés indépendamment | ==Internet (IP)== |
| Cellules | paquets de taille fixe (53 octets) | ==ATM== |`,
        },
        {
          h: 'Sécurité Wi-Fi (rappel)',
          body: `Deux mesures attendues avec leur objectif :
- ==WPA2 / WPA3== : chiffrer les échanges (confidentialité).
- ==Filtrage MAC== ou ==802.1X== : n'autoriser que les appareils connus (contrôle d'accès).
Autres : masquer le SSID, portail captif, changer le mot de passe par défaut de la borne.
[[schema:wifi-sec]]`,
        },
      ],
      keys: ['Circuits : RTC ; paquets : Internet ; cellules : ATM', 'Wi-Fi : WPA2/3 + filtrage MAC / 802.1X'],
    },
  ],
  flash: [
    ['Définir un réseau informatique.', 'Ensemble d\'équipements reliés pour partager des ressources et échanger des informations.'],
    ['Caractéristiques fonctionnelles d\'un réseau ?', 'Débit, fiabilité, disponibilité, sécurité, latence, étendue.'],
    ['Rôle de la couche 6 ?', 'Présentation : format des données, codage, chiffrement, compression.'],
    ['Rôle de la couche 4 ?', 'Transport : communication de bout en bout, segmentation, fiabilité, contrôle de flux.'],
    ['Rôle de la couche 2 ?', 'Liaison : trames, adressage MAC, détection d\'erreurs, accès au support.'],
    ['Qu\'est-ce qu\'un protocole routable ? Exemple ?', 'Protocole avec adresse réseau + hôte, acheminable entre réseaux par des routeurs. Ex. IP.'],
    ['Rôle du préambule Ethernet ?', 'Synchroniser l\'horloge du récepteur (7 octets) avant le SFD.'],
    ['Taille du champ données Ethernet ?', '46 à 1500 octets.'],
    ['À quoi sert le FCS ?', 'À détecter les erreurs de transmission (CRC).'],
    ['Principe du codage Manchester ?', 'Une transition au milieu de chaque bit, ce qui assure la synchronisation.'],
    ['Codage de 1000Base-T ?', 'PAM-5.'],
    ['Débit et bande de 802.11b ?', '11 Mb/s, 2,4 GHz.'],
    ['Méthode d\'accès du Wi-Fi ?', 'CSMA/CA.'],
    ['Protocole de transport de la pile IPX/SPX ?', 'SPX.'],
    ['Définir la commutation.', 'Mécanisme d\'établissement du chemin ou d\'aiguillage des données entre nœuds.'],
    ['Exemple de commutation de circuits ?', 'Le RTC (téléphone fixe).'],
    ['Exemple de commutation de cellules ?', 'ATM (cellules de 53 octets).'],
    ['Unité de données de la couche 3 ?', 'Le paquet.'],
  ],
  qcm: [
    { q: 'Le chiffrement et la compression relèvent de la couche :', o: ['7', '6', '5', '4'], a: 1, e: 'Présentation.' },
    { q: 'Le contrôle de bout en bout est assuré par la couche :', o: ['2', '3', '4', '5'], a: 2, e: 'Transport.' },
    { q: 'Protocole non routable :', o: ['IP', 'IPX', 'NetBEUI', 'IPv6'], a: 2, e: 'Pas d\'adresse réseau.' },
    { q: 'Le préambule Ethernet sert à :', o: ['détecter les erreurs', 'synchroniser le récepteur', 'adresser la trame', 'indiquer le protocole'], a: 1, e: '' },
    { q: 'Codage avec transition au milieu de chaque bit :', o: ['NRZ', 'Manchester', 'PAM-5', 'MLT-3'], a: 1, e: '' },
    { q: 'Le RTC utilise la commutation de :', o: ['paquets', 'circuits', 'messages', 'cellules'], a: 1, e: '' },
    { q: 'Connecteur de 1000Base-T :', o: ['BNC', 'RJ11', 'RJ45', 'SC'], a: 2, e: '' },
    { q: 'Taille d\'une cellule ATM :', o: ['48 o', '53 o', '64 o', '1500 o'], a: 1, e: '5 d\'en-tête + 48 de données.' },
    { q: 'SPX correspond à la couche OSI :', o: ['2', '3', '4', '7'], a: 2, e: 'Transport, comme TCP.' },
    { q: '802.11b fonctionne dans la bande :', o: ['900 MHz', '2,4 GHz', '5 GHz', '60 GHz'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Compléter le tableau comparatif 1000Base-T / 802.11b (topologie, support, connecteur, débit, distance, codage).',
      pts: 4,
      model: `| | 1000Base-T | 802.11b |
|---|---|---|
| Topologie | étoile | sans fil (infrastructure) |
| Support | paire torsadée cat 5e | ondes radio 2,4 GHz |
| Connecteur | RJ45 | antenne |
| Débit | 1 Gb/s | 11 Mb/s |
| Distance | 100 m | ≈ 100 m en extérieur |
| Codage | PAM-5 | DSSS/CCK |`,
      keys: ['Topologie', 'Support', 'Débit', 'Distance', 'Codage'],
    },
    {
      q: 'Qu\'est-ce que la commutation ? Citer ses types avec un exemple chacun.',
      pts: 3,
      model: `La commutation est le mécanisme qui permet d'acheminer les données entre deux points à travers les nœuds d'un réseau.
- Circuits : chemin réservé de bout en bout (RTC).
- Messages : stockage et retransmission du message entier (messagerie).
- Paquets : découpage en paquets indépendants (Internet).
- Cellules : paquets de taille fixe (ATM).`,
      keys: ['Définition', '4 types', 'Exemples'],
    },
  ],
  pairs: [
    ['Couche 6', 'Chiffrement, compression'],
    ['Couche 4', 'Bout en bout'],
    ['Couche 2', 'Trames MAC'],
    ['Préambule', 'Synchronisation'],
    ['FCS', 'Détection d\'erreurs'],
    ['Manchester', 'Transition au milieu du bit'],
    ['ATM', 'Cellules de 53 octets'],
    ['SPX', 'Transport Novell'],
  ],
  order: [
    { title: 'Couches OSI de la 7 à la 1', items: ['Application', 'Présentation', 'Session', 'Transport', 'Réseau', 'Liaison', 'Physique'] },
    { title: 'Champs de la trame Ethernet', items: ['Préambule', 'SFD', 'MAC destination', 'MAC source', 'Type', 'Données', 'FCS'] },
  ],
  tf: [
    { s: 'La couche 3 gère l\'adressage MAC.', v: false, why: 'C\'est la couche 2 ; la 3 gère l\'IP.' },
    { s: 'IP est un protocole routable.', v: true, why: '' },
    { s: 'Le codage NRZ est auto-synchronisant.', v: false, why: 'C\'est Manchester qui l\'est.' },
    { s: 'Internet repose sur la commutation de paquets.', v: true, why: '' },
    { s: '1000Base-T utilise les 4 paires du câble.', v: true, why: '' },
  ],
}
export default s
