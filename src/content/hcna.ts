import type { Subject } from '../types'

const s: Subject = {
  id: 'hcna',
  title: 'Technologies Huawei (HCNA / HCIA)',
  short: 'HCNA',
  semester: 'S5',
  ue: 'Réseaux et programmation',
  tags: ['VRP', 'VLAN', 'STP', 'OSPF', 'ACL', 'NAT', 'VRRP'],
  format: 'Pas d\'épreuve IAI disponible. Format probable : QCM style certification HCIA + configuration VRP (VLAN, routage, ACL, NAT).',
  patterns: [
    { src: 'Format HCIA-Datacom', what: 'QCM simples et multiples sur VRP, vues de commandes, VLAN, STP, OSPF, ACL, NAT, AAA, DHCP.' },
    { src: 'Parallèle CCNA 3 (IAI)', what: 'Les mêmes notions qu\'en CCNA 3, mais avec la syntaxe Huawei : savoir traduire une configuration Cisco en VRP.' },
  ],
  chapters: [
    {
      id: 'vrp',
      title: 'Le système VRP et ses vues',
      intro: 'Naviguer dans la ligne de commande Huawei.',
      sections: [
        {
          h: 'Les vues',
          body: `**VRP** (Versatile Routing Platform) est le système des routeurs et commutateurs Huawei.
| Vue | Invite | Entrée |
|---|---|---|
| Utilisateur | \`<Huawei>\` | à la connexion |
| Système | \`[Huawei]\` | \`system-view\` |
| Interface | \`[Huawei-GigabitEthernet0/0/1]\` | \`interface g0/0/1\` |
| Protocole | \`[Huawei-ospf-1]\` | \`ospf 1\` |
\`quit\` remonte d'un niveau, \`return\` (ou Ctrl+Z) revient à la vue utilisateur.`,
        },
        {
          h: 'Équivalences Cisco ↔ Huawei',
          body: `| Cisco | Huawei |
|---|---|
| \`show\` | ==\`display\`== |
| \`no\` | ==\`undo\`== |
| \`configure terminal\` | \`system-view\` |
| \`hostname R1\` | \`sysname R1\` |
| \`copy run start\` / \`write\` | ==\`save\`== |
| \`show running-config\` | \`display current-configuration\` |
| \`exit\` | \`quit\` |
| \`shutdown\` | \`shutdown\` / \`undo shutdown\` |
\`\`\`
<Huawei> system-view
[Huawei] sysname R1
[R1] interface GigabitEthernet0/0/0
[R1-GigabitEthernet0/0/0] ip address 192.168.1.1 24
[R1-GigabitEthernet0/0/0] return
<R1> save
\`\`\``,
        },
      ],
      keys: ['display = show ; undo = no ; save = write', 'system-view pour configurer', 'Le masque peut s\'écrire en longueur (24)'],
    },
    {
      id: 'commutation',
      title: 'VLAN, trunk et STP',
      intro: 'La commutation à la mode Huawei.',
      sections: [
        {
          h: 'Types de ports',
          body: `- **access** : un seul VLAN, vers un terminal.
- **trunk** : plusieurs VLAN étiquetés, entre commutateurs.
- **hybrid** : (type par défaut sur beaucoup de modèles) mélange étiqueté/non étiqueté par VLAN.
- **PVID** : VLAN attribué aux trames non étiquetées (équivalent du VLAN natif).
\`\`\`
[SW1] vlan batch 10 20
[SW1] interface g0/0/1
[SW1-GigabitEthernet0/0/1] port link-type access
[SW1-GigabitEthernet0/0/1] port default vlan 10
[SW1] interface g0/0/24
[SW1-GigabitEthernet0/0/24] port link-type trunk
[SW1-GigabitEthernet0/0/24] port trunk allow-pass vlan 10 20
\`\`\`
Inter-VLAN sur commutateur L3 : \`interface Vlanif10\` puis \`ip address\`.`,
        },
        {
          h: 'STP chez Huawei',
          body: `Huawei utilise par défaut ==MSTP== (\`stp mode mstp\`), compatible STP/RSTP.
- Priorité par défaut 32768 ; \`stp root primary\` ou \`stp priority 4096\`.
- **Edge port** : \`stp edged-port enable\` (équivalent PortFast).
- Rôles des ports : racine, désigné, alternatif, de secours.
[[schema:stp]]`,
        },
      ],
      keys: ['vlan batch 10 20', 'port link-type access|trunk|hybrid', 'port trunk allow-pass vlan', 'Vlanif = SVI ; MSTP par défaut'],
    },
    {
      id: 'routage',
      title: 'Routage, VRRP et DHCP',
      intro: 'Acheminer et rendre la passerelle redondante.',
      sections: [
        {
          h: 'Statique et OSPF',
          body: `\`\`\`
[R1] ip route-static 10.2.0.0 24 10.1.1.2
[R1] ip route-static 0.0.0.0 0 10.1.1.2          # route par défaut
[R1] ospf 1 router-id 1.1.1.1
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 192.168.1.0 0.0.0.255
[R1] display ip routing-table
[R1] display ospf peer brief
\`\`\`
**Préférences Huawei** (équivalent de la distance administrative, la plus petite gagne) : ==direct 0, OSPF 10, statique 60, RIP 100==, OSPF externe 150, BGP 255.`,
        },
        {
          h: 'VRRP et DHCP',
          body: `**VRRP** (standard) assure une passerelle virtuelle redondante, comme HSRP chez Cisco. Priorité par défaut **100**, le maître envoie des annonces toutes les **1 s**.
\`\`\`
[R1-GigabitEthernet0/0/1] vrrp vrid 1 virtual-ip 192.168.1.254
[R1-GigabitEthernet0/0/1] vrrp vrid 1 priority 120
\`\`\`
DHCP :
\`\`\`
[R1] dhcp enable
[R1] ip pool LAN
[R1-ip-pool-LAN] network 192.168.1.0 mask 24
[R1-ip-pool-LAN] gateway-list 192.168.1.254
[R1-ip-pool-LAN] dns-list 8.8.8.8
[R1-GigabitEthernet0/0/1] dhcp select global
\`\`\``,
        },
      ],
      keys: ['ip route-static réseau masque saut', 'Préférences : direct 0, OSPF 10, statique 60, RIP 100', 'VRRP : priorité 100, annonces 1 s', 'ip pool + dhcp select global'],
    },
    {
      id: 'acl-nat',
      title: 'ACL, NAT et AAA',
      intro: 'Filtrer, traduire et authentifier.',
      sections: [
        {
          h: 'ACL',
          body: `| Type | Numéros | Critères |
|---|---|---|
| Basique | ==2000-2999== | IP source |
| Avancée | ==3000-3999== | source, destination, protocole, ports |
| Couche 2 | 4000-4999 | MAC, type |
\`\`\`
[R1] acl 3000
[R1-acl-adv-3000] rule 5 deny tcp source 192.168.10.0 0.0.0.255 destination 10.1.1.10 0 destination-port eq 23
[R1-acl-adv-3000] rule 10 permit ip
[R1-GigabitEthernet0/0/1] traffic-filter inbound acl 3000
\`\`\`
Les règles sont numérotées par pas de 5 ; une adresse précise utilise le wildcard **0**.`,
        },
        {
          h: 'NAT et AAA',
          body: `- **Easy IP** : PAT sur l'adresse de l'interface de sortie.
\`\`\`
[R1] acl 2000
[R1-acl-basic-2000] rule permit source 192.168.0.0 0.0.255.255
[R1-GigabitEthernet0/0/2] nat outbound 2000
\`\`\`
- **NAT Server** (statique pour un serveur) : \`nat server protocol tcp global 41.202.1.2 www inside 192.168.1.10 www\`.
- **AAA** : Authentication, Authorization, Accounting. Domaine par défaut \`default\`, utilisateurs locaux avec \`local-user admin password cipher …\` ou serveur RADIUS/HWTACACS.`,
        },
      ],
      keys: ['ACL basique 2000-2999 ; avancée 3000-3999', 'traffic-filter inbound acl', 'Easy IP = nat outbound acl', 'AAA : authentification, autorisation, traçabilité'],
    },
  ],
  flash: [
    ['Que signifie VRP ?', 'Versatile Routing Platform, le système d\'exploitation Huawei.'],
    ['Commande pour passer en vue système ?', 'system-view.'],
    ['Équivalent Huawei de show ?', 'display.'],
    ['Équivalent Huawei de no ?', 'undo.'],
    ['Comment enregistrer la configuration ?', 'save (en vue utilisateur).'],
    ['Changer le nom de l\'équipement ?', 'sysname NOM.'],
    ['Créer les VLAN 10 et 20 en une fois ?', 'vlan batch 10 20.'],
    ['Trois types de ports Huawei ?', 'access, trunk, hybrid.'],
    ['Qu\'est-ce que le PVID ?', 'Le VLAN attribué aux trames non étiquetées reçues sur un port.'],
    ['Autoriser les VLAN 10 et 20 sur un trunk ?', 'port trunk allow-pass vlan 10 20.'],
    ['Interface L3 d\'un VLAN chez Huawei ?', 'Vlanif (ex. interface Vlanif10).'],
    ['Mode STP par défaut chez Huawei ?', 'MSTP.'],
    ['Préférence OSPF interne chez Huawei ?', '10 (statique 60, RIP 100).'],
    ['Commande de route statique ?', 'ip route-static réseau masque prochain_saut.'],
    ['Afficher les voisins OSPF ?', 'display ospf peer brief.'],
    ['Rôle de VRRP ?', 'Fournir une passerelle virtuelle redondante (standard).'],
    ['Priorité VRRP par défaut ?', '100.'],
    ['Plage des ACL basiques ?', '2000 à 2999.'],
    ['Plage des ACL avancées ?', '3000 à 3999.'],
    ['Appliquer une ACL sur une interface ?', 'traffic-filter inbound|outbound acl N.'],
    ['Qu\'est-ce que Easy IP ?', 'Le PAT sur l\'adresse de l\'interface de sortie (nat outbound ACL).'],
    ['Que signifie AAA ?', 'Authentication, Authorization, Accounting.'],
  ],
  qcm: [
    { q: 'Invite de la vue système :', o: ['<Huawei>', '[Huawei]', 'Huawei#', 'Huawei>'], a: 1, e: '' },
    { q: 'Commande pour annuler une configuration :', o: ['no', 'undo', 'delete', 'reset'], a: 1, e: '' },
    { q: 'Préférence par défaut d\'une route statique Huawei :', o: ['1', '10', '60', '120'], a: 2, e: '' },
    { q: 'Une ACL numérotée 3001 est :', o: ['basique', 'avancée', 'de couche 2', 'invalide'], a: 1, e: '' },
    { q: 'Type de port qui transporte des VLAN étiquetés et non étiquetés selon le VLAN :', o: ['access', 'trunk', 'hybrid', 'routed'], a: 2, e: '' },
    { q: 'Protocole standard de redondance de passerelle :', o: ['HSRP', 'VRRP', 'GLBP', 'PAgP'], a: 1, e: 'HSRP et GLBP sont Cisco.' },
    { q: 'Commande pour afficher la table de routage :', o: ['show ip route', 'display ip routing-table', 'display route', 'show routing'], a: 1, e: '' },
    { q: 'Mode STP par défaut sur un commutateur Huawei :', o: ['STP', 'RSTP', 'MSTP', 'PVST+'], a: 2, e: '' },
    { q: 'Pour le NAT Easy IP, on utilise :', o: ['nat server', 'nat outbound acl', 'nat static', 'ip nat inside'], a: 1, e: '' },
    { q: 'Dans AAA, le « deuxième A » correspond à :', o: ['Accounting', 'Authorization', 'Access', 'Audit'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Sur un commutateur Huawei, créer les VLAN 10 et 20, mettre G0/0/1 en accès VLAN 10 et G0/0/24 en trunk pour les deux VLAN. Enregistrer.',
      pts: 4,
      model: `\`\`\`
<Huawei> system-view
[Huawei] sysname SW1
[SW1] vlan batch 10 20
[SW1] interface GigabitEthernet0/0/1
[SW1-GigabitEthernet0/0/1] port link-type access
[SW1-GigabitEthernet0/0/1] port default vlan 10
[SW1-GigabitEthernet0/0/1] quit
[SW1] interface GigabitEthernet0/0/24
[SW1-GigabitEthernet0/0/24] port link-type trunk
[SW1-GigabitEthernet0/0/24] port trunk allow-pass vlan 10 20
[SW1-GigabitEthernet0/0/24] return
<SW1> save
\`\`\``,
      keys: ['vlan batch', 'access + default vlan', 'trunk + allow-pass', 'save'],
    },
  ],
  pairs: [
    ['display', 'show'],
    ['undo', 'no'],
    ['save', 'write'],
    ['sysname', 'hostname'],
    ['Vlanif', 'SVI'],
    ['VRRP', 'HSRP'],
    ['ACL 2000', 'ACL standard'],
    ['Easy IP', 'PAT'],
  ],
  order: [
    { title: 'Navigation VRP', items: ['<Huawei>', 'system-view', '[Huawei]', 'interface g0/0/1', 'return', 'save'] },
  ],
  tf: [
    { s: 'Chez Huawei, une préférence plus petite est meilleure.', v: true, why: 'Comme la distance administrative.' },
    { s: 'VRRP est un protocole propriétaire Huawei.', v: false, why: 'C\'est un standard IETF.' },
    { s: 'save s\'exécute dans la vue utilisateur.', v: true, why: '' },
    { s: 'Une ACL basique filtre sur les ports TCP.', v: false, why: 'Il faut une ACL avancée (3000-3999).' },
  ],
  calc: ['wildcard'],
}
export default s
