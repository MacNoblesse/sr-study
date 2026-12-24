import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-supervision',
      title: 'Supervision du réseau et SNMP',
      intro: 'Surveiller le réseau pour réagir avant les utilisateurs.',
      sections: [
        {
          h: 'Les cinq domaines de la gestion (FCAPS)',
          body: `Le modèle ISO de gestion de réseau couvre cinq domaines :
- ==Fault== (pannes) : détecter, isoler, réparer.
- ==Configuration== : inventaire, versions, sauvegarde des configurations.
- ==Accounting== (comptabilité) : qui consomme quoi.
- ==Performance== : débit, latence, taux d'utilisation.
- ==Security== : accès, journaux, alertes.`,
        },
        {
          h: 'SNMP',
          body: `**SNMP** (Simple Network Management Protocol) fonctionne en ==UDP 161== (requêtes) et ==UDP 162== (traps).
- Le **manager** (station de supervision) interroge les **agents** installés sur les équipements.
- Chaque information a un identifiant (**OID**) rangé dans la ==MIB== (Management Information Base).
- Opérations : ==GET== (lire), ==SET== (modifier), ==TRAP== (l'agent prévient le manager sans qu'on lui demande).
- Versions : v1 et v2c protégées par une simple **communauté** en clair (« public ») ; ==SNMPv3== ajoute authentification et chiffrement.`,
        },
        {
          h: 'Les outils et les journaux',
          body: `- Supervision : ==Nagios, Zabbix, Centreon, PRTG==. Ils affichent l'état (OK, warning, critique) et envoient des alertes.
- Journalisation centralisée : ==Syslog== (UDP 514), niveaux de 0 (emergency) à 7 (debug).
- Analyse de trafic : Wireshark (capture), NetFlow (statistiques de flux).
- Synchronisation de l'heure : ==NTP== (UDP 123), indispensable pour comparer les journaux.`,
        },
      ],
      keys: ['FCAPS : Fault, Configuration, Accounting, Performance, Security', 'SNMP UDP 161/162', 'MIB + OID ; GET, SET, TRAP', 'SNMPv3 = authentification + chiffrement', 'Syslog 514, NTP 123'],
      kind: 'base',
    },
    {
      id: 'b-ipv6',
      title: 'IPv6 essentiel',
      intro: 'Lire, abréger et configurer une adresse IPv6.',
      sections: [
        {
          h: 'Écriture',
          body: `Une adresse IPv6 fait ==128 bits==, en 8 groupes de 4 chiffres hexadécimaux séparés par « : ».
Règles d'abréviation :
1. On supprime les ==zéros de tête== de chaque groupe : 0db8 → db8.
2. On remplace **une seule** suite de groupes à zéro par ==::==.
Exemple : 2001:0db8:0000:0000:0000:ff00:0042:8329 → ==2001:db8::ff00:42:8329==.
Le préfixe s'écrit comme en IPv4 : /64 pour un réseau local.`,
        },
        {
          h: 'Types d\'adresses',
          body: `| Type | Préfixe | Rôle |
|---|---|---|
| Globale unicast | ==2000::/3== | routable sur Internet |
| Lien local | ==FE80::/10== | uniquement sur le lien, créée automatiquement |
| Unique locale | FC00::/7 | équivalent des adresses privées |
| Multicast | ==FF00::/8== | un groupe (remplace le broadcast) |
| Bouclage | ::1 | équivalent de 127.0.0.1 |`,
        },
        {
          h: 'Configuration automatique',
          body: `- ==SLAAC== : le routeur annonce le préfixe (Router Advertisement) et le poste fabrique lui-même la partie hôte (EUI-64 ou aléatoire).
- ==DHCPv6== : un serveur distribue les adresses, comme en IPv4.
- **NDP** (Neighbor Discovery) remplace ARP.
Cisco : \`ipv6 unicast-routing\` puis \`ipv6 address 2001:db8:1::1/64\` sur l'interface.`,
        },
      ],
      keys: ['128 bits, 8 groupes hexadécimaux', ':: une seule fois', 'FE80 lien local, FF00 multicast, 2000::/3 globale', 'SLAAC, DHCPv6 ; NDP remplace ARP'],
      kind: 'base',
    },
  ],
  flash: [
    ['Que signifie FCAPS ?', 'Fault, Configuration, Accounting, Performance, Security : les 5 domaines de la gestion de réseau.'],
    ['Ports de SNMP ?', 'UDP 161 pour les requêtes, UDP 162 pour les traps.'],
    ['Qu\'est-ce que la MIB ?', 'La base où sont rangés les objets gérés (OID) d\'un équipement.'],
    ['Qu\'est-ce qu\'un trap SNMP ?', 'Une alerte envoyée par l\'agent au manager sans requête préalable.'],
    ['Quelle version de SNMP chiffre ?', 'SNMPv3.'],
    ['Cite trois outils de supervision.', 'Nagios, Zabbix, Centreon (ou PRTG).'],
    ['Port de Syslog ?', 'UDP 514.'],
    ['Abréger 2001:0db8:0000:0000:0000:0000:0000:0001.', '2001:db8::1'],
    ['Préfixe des adresses IPv6 de lien local ?', 'FE80::/10.'],
    ['Qu\'est-ce que SLAAC ?', 'L\'autoconfiguration : le poste construit son adresse à partir du préfixe annoncé par le routeur.'],
    ['Quel protocole remplace ARP en IPv6 ?', 'NDP (Neighbor Discovery Protocol).'],
  ],
  qcm: [
    { q: 'L\'opération SNMP qui modifie une valeur :', o: ['GET', 'SET', 'TRAP', 'WALK'], a: 1, e: '' },
    { q: 'La communauté « public » est utilisée par :', o: ['SNMPv1/v2c', 'SNMPv3', 'Syslog', 'NTP'], a: 0, e: 'Elle circule en clair.' },
    { q: 'Quelle écriture IPv6 est invalide ?', o: ['2001:db8::1', 'fe80::1', '2001::db8::1', '::1'], a: 2, e: ':: ne peut apparaître qu\'une fois.' },
    { q: 'IPv6 remplace le broadcast par :', o: ['l\'anycast', 'le multicast', 'l\'unicast', 'rien'], a: 1, e: '' },
    { q: 'Le domaine FCAPS qui mesure la latence :', o: ['Fault', 'Accounting', 'Performance', 'Security'], a: 2, e: '' },
  ],
  tf: [
    { s: 'SNMP utilise TCP.', v: false, why: 'Il utilise UDP 161 et 162.' },
    { s: 'Une adresse IPv6 fait 128 bits.', v: true, why: '' },
  ],
  pairs: [['SNMP', 'UDP 161'], ['Syslog', 'UDP 514'], ['NTP', 'UDP 123'], ['FE80::/10', 'Lien local']],
}
export default b
