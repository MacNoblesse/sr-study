import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-intervlan',
      title: 'Routage inter-VLAN et sécurité des ports',
      intro: 'Faire communiquer les VLAN et protéger les ports d\'accès.',
      sections: [
        {
          h: 'Trois façons de router entre VLAN',
          body: `| Méthode | Principe | Limite |
|---|---|---|
| Routeur classique | une interface physique par VLAN | consomme beaucoup de ports |
| ==Router-on-a-stick== | un seul lien trunk, une **sous-interface** par VLAN | le lien unique peut saturer |
| ==Commutateur de niveau 3 (SVI)== | une interface VLAN virtuelle par VLAN | la solution des entreprises |
Router-on-a-stick :
\`\`\`
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
\`\`\`
Commutateur L3 : \`ip routing\` puis \`interface vlan 10\` et \`ip address …\`.`,
        },
        {
          h: 'Port security',
          body: `Elle limite les adresses MAC autorisées sur un port d'accès.
\`\`\`
interface f0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
\`\`\`
Modes de violation : ==protect== (rejette sans rien signaler), ==restrict== (rejette et journalise), ==shutdown== (met le port en err-disabled, par défaut).`,
        },
        {
          h: 'Autres protections de couche 2',
          body: `- ==DHCP snooping== : seuls les ports « trusted » (vers le vrai serveur) peuvent envoyer des offres DHCP. Bloque les faux serveurs DHCP.
- ==DAI== (Dynamic ARP Inspection) : vérifie les réponses ARP grâce à la table du DHCP snooping. Bloque l'ARP spoofing.
- ==BPDU Guard== : coupe un port d'accès qui reçoit des BPDU (un commutateur pirate).
- Mettre les ports inutilisés dans un VLAN poubelle et les éteindre (\`shutdown\`).`,
        },
      ],
      keys: ['Router-on-a-stick : sous-interfaces + dot1Q', 'Commutateur L3 : ip routing + SVI', 'Violation : protect, restrict, shutdown', 'DHCP snooping, DAI, BPDU Guard'],
      kind: 'base',
    },
    {
      id: 'b-wan',
      title: 'WAN, VPN, QoS et SDN',
      intro: 'Les notions générales de la fin du programme CCNA 3.',
      sections: [
        {
          h: 'Les WAN',
          body: `Un WAN relie des sites éloignés via un opérateur.
- Liaisons **dédiées** (louées) : chères mais garanties.
- **Commutation de paquets** : Frame Relay (ancien), ==MPLS== (l'opérateur aiguille par étiquettes).
- **Internet** : DSL, câble, fibre, 4G, avec un ==VPN== pour la sécurité.
- Équipements : ==DTE== (routeur du client) et ==DCE== (modem de l'opérateur, il fournit l'horloge).`,
        },
        {
          h: 'La qualité de service (QoS)',
          body: `Quand le lien est saturé, la QoS décide qui passe en premier. Les quatre critères : ==bande passante, délai, gigue (variation du délai), perte==.
La voix exige : délai < 150 ms, gigue < 30 ms, perte < 1 %.
Étapes : ==classifier et marquer== (DSCP, CoS), ==mettre en file== (LLQ = file prioritaire pour la voix), ==limiter== (policing, shaping), éviter la congestion (WRED).
Modèles : best effort (aucune), IntServ (réservation RSVP), ==DiffServ== (classes marquées, le plus utilisé).`,
        },
        {
          h: 'Virtualisation et SDN',
          body: `- **Virtualisation** : un hyperviseur fait tourner plusieurs machines virtuelles. Type 1 (bare metal : ESXi, Hyper-V) ou type 2 (sur un OS : VirtualBox).
- ==SDN== (Software Defined Networking) sépare le ==plan de contrôle== (les décisions, centralisées dans un **contrôleur**) du ==plan de données== (le transfert, dans les équipements).
- API **southbound** : contrôleur → équipements (OpenFlow). API **northbound** : applications → contrôleur (REST).
- Automatisation : Ansible, Puppet, Chef ; formats JSON, YAML, XML.`,
        },
      ],
      keys: ['DTE client, DCE opérateur', 'QoS : bande passante, délai, gigue, perte', 'DiffServ + marquage DSCP', 'SDN : contrôle centralisé, données dans les équipements', 'Southbound OpenFlow, northbound REST'],
      kind: 'base',
    },
  ],
  flash: [
    ['Principe du router-on-a-stick ?', 'Un seul lien trunk vers le routeur, avec une sous-interface par VLAN (encapsulation dot1Q).'],
    ['Commande pour activer le routage sur un commutateur L3 ?', 'ip routing'],
    ['Qu\'est-ce qu\'une SVI ?', 'Une interface VLAN virtuelle sur un commutateur L3, qui sert de passerelle au VLAN.'],
    ['Mode de violation par défaut de port-security ?', 'shutdown (port en err-disabled).'],
    ['Différence protect / restrict ?', 'Les deux rejettent les trames ; restrict journalise et compte les violations, protect non.'],
    ['Contre quoi protège le DHCP snooping ?', 'Les faux serveurs DHCP (rogue DHCP).'],
    ['Rôle de la DAI ?', 'Vérifier les réponses ARP pour bloquer l\'ARP spoofing.'],
    ['Les quatre paramètres de la QoS ?', 'Bande passante, délai, gigue, perte de paquets.'],
    ['Délai maximal conseillé pour la voix ?', '150 ms.'],
    ['Que sépare le SDN ?', 'Le plan de contrôle (contrôleur central) et le plan de données (équipements).'],
    ['Hyperviseur de type 1 ?', 'Installé directement sur le matériel (ESXi, Hyper-V).'],
  ],
  qcm: [
    { q: 'Commande d\'une sous-interface pour le VLAN 20 :', o: ['switchport access vlan 20', 'encapsulation dot1Q 20', 'vlan 20', 'ip routing 20'], a: 1, e: '' },
    { q: 'Quel modèle de QoS marque les paquets en classes ?', o: ['best effort', 'IntServ', 'DiffServ', 'RSVP'], a: 2, e: '' },
    { q: 'L\'équipement qui fournit l\'horloge sur une liaison série :', o: ['DTE', 'DCE', 'CSU', 'hub'], a: 1, e: '' },
    { q: 'OpenFlow est une API :', o: ['northbound', 'southbound', 'eastbound', 'REST'], a: 1, e: 'Du contrôleur vers les équipements.' },
    { q: 'BPDU Guard est placé sur :', o: ['les trunks', 'les ports d\'accès', 'les routeurs', 'les ports WAN'], a: 1, e: 'Aucun commutateur ne doit y être branché.' },
  ],
  tf: [
    { s: 'La gigue est la variation du délai.', v: true, why: '' },
    { s: 'VirtualBox est un hyperviseur de type 1.', v: false, why: 'Il tourne sur un OS : type 2.' },
  ],
  pairs: [['DHCP snooping', 'Faux serveur DHCP'], ['DAI', 'ARP spoofing'], ['LLQ', 'File prioritaire voix'], ['SDN', 'Contrôleur central']],
}
export default b
