import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-vrp-fichiers',
      title: 'Gérer un équipement Huawei',
      intro: 'Sauvegarder, nommer, accéder à distance : le quotidien sur VRP.',
      sections: [
        {
          h: 'Commandes de base',
          body: `| Action | Huawei (VRP) | Cisco |
|---|---|---|
| Nommer l'équipement | \`sysname R1\` | \`hostname R1\` |
| Voir la configuration | \`display current-configuration\` | \`show running-config\` |
| Enregistrer | ==\`save\`== | \`copy run start\` |
| Annuler une commande | ==\`undo …\`== | \`no …\` |
| Voir les interfaces | \`display ip interface brief\` | \`show ip interface brief\` |
| Redémarrer | \`reboot\` | \`reload\` |
La configuration enregistrée s'appelle ==vrpcfg.zip== dans la mémoire flash. \`dir\` liste les fichiers, \`startup saved-configuration\` choisit le fichier de démarrage.`,
        },
        {
          h: 'Accès à distance',
          body: `On accède au VRP par la **console**, par ==Telnet== (en clair) ou par ==SSH== (chiffré, à préférer).
\`\`\`
user-interface vty 0 4
 authentication-mode aaa
 protocol inbound ssh
aaa
 local-user admin password cipher Huawei@123
 local-user admin service-type ssh
 local-user admin privilege level 15
\`\`\`
Il faut aussi activer le serveur : \`stelnet server enable\` et générer les clés : \`rsa local-key-pair create\`.`,
        },
        {
          h: 'eNSP',
          body: `==eNSP== (Enterprise Network Simulation Platform) est le simulateur gratuit de Huawei, l'équivalent de Packet Tracer. Il émule des routeurs AR, des commutateurs S5700 et des PC. Il s'appuie sur VirtualBox et peut capturer le trafic avec Wireshark.`,
        },
      ],
      keys: ['sysname, display, save, undo', 'Configuration : vrpcfg.zip', 'SSH : stelnet server enable + rsa local-key-pair create', 'eNSP = simulateur Huawei'],
      kind: 'base',
    },
    {
      id: 'b-ethtrunk',
      title: 'Eth-Trunk, IPv6 et WLAN chez Huawei',
      intro: 'Trois notions générales de la certification HCIA/HCNA.',
      sections: [
        {
          h: 'Eth-Trunk (agrégation de liens)',
          body: `L'==Eth-Trunk== regroupe plusieurs liens physiques en un lien logique : plus de débit et une tolérance aux pannes. C'est l'équivalent de l'EtherChannel Cisco.
Modes : ==manuel== (pas de négociation) ou ==LACP== (négociation standard IEEE 802.3ad).
\`\`\`
interface Eth-Trunk 1
 mode lacp-static
interface GigabitEthernet0/0/1
 eth-trunk 1
\`\`\`
Les liens agrégés doivent avoir la même vitesse, le même duplex et le même type de port.`,
        },
        {
          h: 'IPv6 sur VRP',
          body: `\`\`\`
ipv6
interface GigabitEthernet0/0/0
 ipv6 enable
 ipv6 address 2001:db8:1::1 64
 ipv6 address auto link-local
\`\`\`
La commande globale \`ipv6\` active IPv6 sur le routeur, puis \`ipv6 enable\` sur chaque interface. OSPFv3 assure le routage dynamique IPv6.`,
        },
        {
          h: 'Le WLAN',
          body: `- Architecture **Fat AP** : chaque borne est autonome (petits sites).
- Architecture ==Fit AP + AC== : les bornes sont pilotées par un **contrôleur** (Access Controller) via le protocole ==CAPWAP==. C'est la solution des entreprises.
- **SSID** : nom du réseau ; plusieurs SSID peuvent correspondre à plusieurs VLAN.
- Normes : 802.11n (Wi-Fi 4), ac (Wi-Fi 5), ==ax (Wi-Fi 6)==. Bandes 2,4 GHz et 5 GHz.
- Sécurité : WPA2/WPA3, en mode Personnel (clé partagée) ou Entreprise (802.1X + RADIUS).`,
        },
      ],
      keys: ['Eth-Trunk = EtherChannel ; manuel ou LACP', 'Mêmes vitesse, duplex, type', 'ipv6 (global) + ipv6 enable (interface)', 'Fit AP + AC via CAPWAP'],
      kind: 'base',
    },
  ],
  flash: [
    ['Équivalent Huawei de « no » ?', 'undo'],
    ['Enregistrer la configuration sur VRP ?', 'save'],
    ['Nom du fichier de configuration Huawei par défaut ?', 'vrpcfg.zip'],
    ['Équivalent Huawei de show running-config ?', 'display current-configuration'],
    ['Activer le serveur SSH sur VRP ?', 'stelnet server enable'],
    ['Qu\'est-ce qu\'eNSP ?', 'Le simulateur de réseau gratuit de Huawei.'],
    ['Qu\'est-ce qu\'un Eth-Trunk ?', 'Un lien logique qui agrège plusieurs liens physiques (EtherChannel chez Cisco).'],
    ['Mode négocié de l\'Eth-Trunk ?', 'LACP (mode lacp-static).'],
    ['Protocole entre les Fit AP et l\'AC ?', 'CAPWAP.'],
    ['Différence Fat AP / Fit AP ?', 'Fat AP : borne autonome. Fit AP : borne pilotée par un contrôleur (AC).'],
  ],
  qcm: [
    { q: 'Sur VRP, la commande qui nomme l\'équipement :', o: ['hostname', 'sysname', 'name', 'device-name'], a: 1, e: '' },
    { q: 'Le protocole standard d\'agrégation de liens :', o: ['STP', 'VRRP', 'LACP', 'CAPWAP'], a: 2, e: 'IEEE 802.3ad.' },
    { q: 'Accès distant chiffré à un routeur Huawei :', o: ['Telnet', 'SSH (STelnet)', 'HTTP', 'FTP'], a: 1, e: '' },
    { q: 'Wi-Fi 6 correspond à la norme :', o: ['802.11n', '802.11ac', '802.11ax', '802.11g'], a: 2, e: '' },
  ],
  tf: [
    { s: 'Des liens de vitesses différentes peuvent être agrégés dans un Eth-Trunk.', v: false, why: 'Ils doivent avoir la même vitesse et le même duplex.' },
  ],
  pairs: [['undo', 'no'], ['save', 'copy run start'], ['sysname', 'hostname'], ['Eth-Trunk', 'EtherChannel']],
}
export default b
