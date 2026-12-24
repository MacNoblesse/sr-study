import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-hierarchie',
      title: 'Concevoir un réseau d\'entreprise',
      intro: 'Le modèle en couches et les principes d\'une bonne architecture.',
      sections: [
        {
          h: 'Le modèle hiérarchique à trois couches',
          body: `| Couche | Rôle | Équipements |
|---|---|---|
| ==Cœur== (core) | transporter très vite entre les blocs, sans filtrage | commutateurs L3 rapides, redondants |
| ==Distribution== | routage inter-VLAN, ACL, QoS, agrégation des étages | commutateurs L3 |
| ==Accès== | brancher les utilisateurs, VLAN, port security, PoE | commutateurs L2 |
Pour un petit site, on fusionne cœur et distribution : c'est le ==cœur réduit== (collapsed core).`,
        },
        {
          h: 'Les qualités recherchées',
          body: `- ==Évolutivité== (scalability) : pouvoir ajouter des utilisateurs sans tout refaire.
- ==Redondance / haute disponibilité== : liens doublés, HSRP, EtherChannel, alimentations doublées.
- **Sécurité** : segmentation en VLAN, DMZ, pare-feu.
- **Qualité de service** : priorité à la voix et à la vidéo.
- **Facilité de gestion** : modularité, documentation, supervision.`,
        },
        {
          h: 'Les modèles d\'applications',
          body: `- ==Client-serveur== : un serveur central rend un service à des clients (web, messagerie). Facile à administrer, mais le serveur est un point unique de défaillance.
- ==Pair à pair (P2P)== : chaque machine est à la fois client et serveur (BitTorrent). Pas de point central, mais difficile à contrôler.
- **Architecture n-tiers** : présentation (navigateur), logique métier (serveur d'applications), données (SGBD).`,
        },
      ],
      keys: ['Cœur, distribution, accès', 'Cœur réduit pour les petits sites', 'Évolutivité, redondance, sécurité, QoS, gestion', 'Client-serveur vs P2P ; 3-tiers'],
      kind: 'base',
    },
    {
      id: 'b-cloud',
      title: 'Virtualisation et cloud',
      intro: 'Où tournent les services aujourd\'hui.',
      sections: [
        {
          h: 'La virtualisation',
          body: `L'==hyperviseur== partage un serveur physique entre plusieurs machines virtuelles (VM).
- **Type 1** (bare metal) : directement sur le matériel. VMware ESXi, Hyper-V, Proxmox (KVM).
- **Type 2** : sur un système d'exploitation. VirtualBox, VMware Workstation.
Les ==conteneurs== (Docker) partagent le noyau de l'hôte : plus légers et plus rapides à démarrer qu'une VM, mais moins isolés.
Avantages : moins de serveurs physiques, déploiement rapide, instantanés (snapshots), migration à chaud.`,
        },
        {
          h: 'Les modèles de service',
          body: `| Modèle | Le fournisseur gère | Le client gère | Exemple |
|---|---|---|---|
| ==IaaS== | matériel, réseau, virtualisation | OS, applications, données | AWS EC2, Azure VM |
| ==PaaS== | + OS et environnement d'exécution | applications, données | Heroku, Google App Engine |
| ==SaaS== | tout | ses données et ses paramètres | Gmail, Office 365 |`,
        },
        {
          h: 'Les modèles de déploiement',
          body: `- ==Cloud public== : ressources partagées chez un fournisseur (AWS, Azure, GCP).
- ==Cloud privé== : réservé à une organisation, dans ses locaux ou chez un hébergeur.
- ==Cloud hybride== : public + privé reliés.
- **Communautaire** : partagé par des organisations aux besoins communs.
Caractéristiques du cloud (NIST) : libre-service à la demande, accès par le réseau, ==mutualisation==, ==élasticité rapide==, service mesuré (paiement à l'usage).`,
        },
      ],
      keys: ['Hyperviseur type 1 (ESXi) / type 2 (VirtualBox)', 'Conteneur = partage du noyau', 'IaaS, PaaS, SaaS', 'Public, privé, hybride, communautaire', 'Élasticité, paiement à l\'usage'],
      kind: 'base',
    },
  ],
  flash: [
    ['Les trois couches du modèle hiérarchique ?', 'Cœur, distribution, accès.'],
    ['Rôle de la couche distribution ?', 'Routage inter-VLAN, ACL, QoS, agrégation des commutateurs d\'accès.'],
    ['Qu\'est-ce qu\'un cœur réduit ?', 'La fusion des couches cœur et distribution, pour les petits réseaux.'],
    ['Inconvénient du client-serveur ?', 'Le serveur est un point unique de défaillance.'],
    ['Différence VM / conteneur ?', 'La VM a son propre OS ; le conteneur partage le noyau de l\'hôte.'],
    ['IaaS, PaaS, SaaS : lequel fournit une application prête à l\'emploi ?', 'SaaS.'],
    ['Exemple de PaaS ?', 'Heroku, Google App Engine.'],
    ['Qu\'est-ce que l\'élasticité dans le cloud ?', 'Ajouter ou retirer des ressources rapidement selon la demande.'],
    ['Cloud hybride ?', 'Combinaison d\'un cloud privé et d\'un cloud public reliés.'],
  ],
  qcm: [
    { q: 'La couche qui fournit le PoE et la port security :', o: ['cœur', 'distribution', 'accès', 'transport'], a: 2, e: '' },
    { q: 'Gmail est un exemple de :', o: ['IaaS', 'PaaS', 'SaaS', 'cloud privé'], a: 2, e: '' },
    { q: 'VMware ESXi est un hyperviseur de type :', o: ['1', '2', '3', 'conteneur'], a: 0, e: 'Il s\'installe directement sur le serveur.' },
    { q: 'En IaaS, le client gère :', o: ['le matériel', 'l\'OS et les applications', 'rien', 'le datacenter'], a: 1, e: '' },
    { q: 'Le modèle sans point central :', o: ['client-serveur', 'pair à pair', '3-tiers', 'mainframe'], a: 1, e: '' },
  ],
  tf: [
    { s: 'La couche cœur doit faire beaucoup de filtrage.', v: false, why: 'Elle doit transporter vite ; le filtrage est en distribution.' },
    { s: 'Un conteneur Docker démarre plus vite qu\'une VM.', v: true, why: 'Il n\'a pas d\'OS complet à démarrer.' },
  ],
  pairs: [['IaaS', 'AWS EC2'], ['PaaS', 'Heroku'], ['SaaS', 'Office 365'], ['Type 2', 'VirtualBox']],
}
export default b
