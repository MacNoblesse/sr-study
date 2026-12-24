import type { Subject } from '../types'

const s: Subject = {
  id: 'adminres',
  title: 'Administration réseau',
  short: 'Admin réseau',
  semester: 'S5',
  ue: 'Management des systèmes et réseaux',
  tags: ['VLSM', 'Câblage', 'Parc', 'DMZ', 'ACL'],
  format: '1 h · QCM unique de 20 questions : +1 juste, −0,25 faux, 0 sans réponse. Respecter l\'ordre, sinon −3 pts.',
  patterns: [
    { src: 'Juin 2022', what: 'Étude de cas E-Soft (Yaoundé + Yagoua, 10.0.0.0/21, 6 directions) : VPN, DMZ, ACL, validité d\'adresses, log OSPF, show ip route.' },
    { src: 'Juin 2021 · Juillet 2021', what: 'Gestion de parc (GLPI), rôle et éthique de l\'administrateur, local technique, baie de brassage, topologie physique.' },
    { src: 'Juin 2021 · Juillet 2021', what: 'Câbles et normes : 10Base2 (185 m), 10Base5 (500 m), paire torsadée (100 m), catégorie 5, IEEE 802.3 / 802.11.' },
    { src: 'Juin 2021 · Juillet 2021', what: 'Modèles centralisé / décentralisé (workgroup), architectures 1/1 et 1/n, durée de vie d\'un PC ou d\'un serveur.' },
  ],
  chapters: [
    {
      id: 'adressage',
      title: 'Adressage IP et VLSM',
      intro: 'Découper un réseau en sous-réseaux de taille adaptée à chaque service.',
      sections: [
        {
          h: 'Rappels essentiels',
          body: `- Un préfixe /n laisse 32 − n bits d'hôtes : ==hôtes utilisables = 2^(32−n) − 2==.
- /30 → 2 hôtes · /29 → 6 · /28 → 14 · /27 → 30 · /26 → 62 · /25 → 126 · /24 → 254 · /23 → 510 · /22 → 1022.
- **Adresse réseau** : tous les bits d'hôte à 0. **Broadcast** : tous à 1. Elles ne sont pas attribuables.
- Une adresse appartient à un réseau si elle est entre l'adresse réseau et le broadcast. Ex. 192.168.4.103 est dans **192.168.4.96/28** (.96 à .111).`,
        },
        {
          h: 'Méthode VLSM (cas E-Soft)',
          body: `Réseau 10.0.0.0/21 (2046 hôtes). Besoins : DIR2 306, DIR1 110, DIR4 63, DIR5 33, DIR6 26, DIR3 10.
1. ==Trier du plus grand au plus petit==.
2. Prendre le plus petit bloc qui suffit, en comptant +2 (réseau et broadcast).
| Direction | Postes | Préfixe | Réseau |
|---|---|---|---|
| DIR2 | 306 | /23 (510) | 10.0.0.0/23 |
| DIR1 | 110 | /25 (126) | 10.0.2.0/25 |
| DIR4 | 63 | /25 (126) car /26 = 62 < 63 | 10.0.2.128/25 |
| DIR5 | 33 | /26 (62) | 10.0.3.0/26 |
| DIR6 | 26 | /27 (30) | 10.0.3.64/27 |
| DIR3 | 10 | /28 (14) | 10.0.3.96/28 |
Pièges du QCM : 10.0.3.126/27 est une adresse d'hôte valide (réseau .96 à .127), mais ==un /27 n'offre que 30 adresses==, donc elle ne convient pas à la DIR4 (63 postes) ; un /23 (510 hôtes) suffit bien pour DIR2 (306).`,
        },
      ],
      keys: ['Hôtes = 2^(32−n) − 2', 'VLSM : trier du plus grand au plus petit', 'Réseau et broadcast ne sont pas attribuables'],
    },
    {
      id: 'securite',
      title: 'Sécuriser et interconnecter les sites',
      intro: 'Les réponses attendues dans l\'étude de cas.',
      sections: [
        {
          h: 'Choisir la bonne solution',
          body: `| Besoin | Solution |
|---|---|
| Relier deux sites de façon sécurisée via un réseau public | ==VPN== |
| Serveur web accessible par les internes et les externes | ==DMZ== |
| Empêcher une direction d'accéder au local technique | ==ACL== |
| Protéger le LAN contre Internet | pare-feu |
Le compartiment réseau où l'on place un serveur public (SW sur la figure) est la **DMZ**.
[[schema:dmz]]`,
        },
        {
          h: 'Lire les sorties Cisco',
          body: `- \`%OSPF-5-ADJCHG: Process 1, Nbr 17.48.2.1 on Serial0/1/0 from LOADING to FULL\` : le routeur a établi une ==adjacence OSPF complète== avec le voisin via Serial0/1/0.
- \`show ip route\` affiche la table de routage : **C** connecté, **L** local, **S** statique, **O** OSPF, **D** EIGRP.
- Dans le mode configuration, \`do show …\` exécute une commande show sans sortir.
- Routage **statique** : on maîtrise chaque route et la distance administrative (1) est plus fiable, mais il faut tout configurer à la main. **Dynamique** : s'adapte seul aux pannes.
- ACL standard \`access-list 50 permit 192.168.122.128 0.0.0.63\` : autorise .128 à .191. Une source .195 est ==rejetée==.
- Relier deux systèmes autonomes : protocole **EGP** (aujourd'hui BGP).`,
        },
      ],
      keys: ['2 sites sécurisés → VPN', 'Serveur public → DMZ', 'Bloquer un service → ACL', 'LOADING → FULL = adjacence établie'],
    },
    {
      id: 'parc',
      title: 'Le métier d\'administrateur et la gestion de parc',
      intro: 'Les questions de culture professionnelle du QCM.',
      sections: [
        {
          h: 'Rôle et éthique',
          body: `- Le rôle principal d'un gestionnaire de réseau : ==faire fonctionner le réseau== (disponibilité, performance, sécurité).
- Particularité de l'administrateur : il ==possède les privilèges d'administration==.
- Administrativement, un administrateur réseau est **un compte utilisateur** (avec des droits élevés).
- Éthique : ==obligation de réserve== (confidentialité de ce qu'il voit).
- Outil de gestion de parc : **GLPI** (souvent couplé à OCS Inventory).
- Durée de vie moyenne : ==PC de bureau 3 ans==, serveur environ 5 ans.`,
        },
        {
          h: 'Projet d\'installation',
          body: `- Étape importante avant tout : le ==recueil des informations== (analyse de l'existant et des besoins), puis le **dimensionnement**.
- L'utilisateur privilégié doit déterminer la **topologie physique** (disposition réelle des équipements).
- Le local qui héberge les équipements : le **local technique**. Les armoires qui centralisent les éléments : **baies de brassage**.
- Pour faciliter les manipulations : ==étiqueter les câbles==.
- Matériel pour le chemin de câble : goulotte, perceuse, tournevis, vis, pince à sertir.
- Pour résoudre un problème : on se sert du **modèle OSI** (couche par couche).`,
        },
        {
          h: 'Modèles et architectures',
          body: `- **Centralisé** (client/serveur, domaine) : architecture ==1/n== (un serveur pour n clients).
- **Décentralisé** : le ==groupe de travail (workgroup)==, poste à poste.
- **Architecture 1/1** : ==un utilisateur pour un compte utilisateur==.
- Le réseau maillé le plus connu : **Internet**.`,
        },
      ],
      keys: ['Rôle : faire fonctionner le réseau', 'Éthique : obligation de réserve', 'GLPI pour le parc', 'Décentralisé = workgroup ; centralisé = 1/n'],
    },
    {
      id: 'cablage',
      title: 'Câblage et normes IEEE',
      intro: 'Les distances et normes à connaître par cœur.',
      sections: [
        {
          h: 'Distances maximales',
          body: `| Support | Nom | Distance |
|---|---|---|
| Coaxial fin | 10Base2 (thin) | ==185 m== |
| Coaxial épais | 10Base5 (thick) | ==500 m== |
| Paire torsadée | 10/100/1000Base-T | ==100 m== |
| Fibre multimode | 1000Base-SX | ≈ 550 m |
| Fibre monomode | 1000Base-LX | ≈ 5 km et plus |
**Catégorie 5** : 100 Mb/s (5e : 1 Gb/s ; 6 : 1 Gb/s, 10 Gb/s sur 55 m).`,
        },
        {
          h: 'Normes IEEE 802',
          body: `- **802.3** : Ethernet (réseaux filaires).
- **802.11** : réseaux sans fil (Wi-Fi).
- **802.1Q** : VLAN · **802.1D** : STP · **802.1X** : authentification.
- **802.2** : sous-couche LLC.
- Les normes **IEEE 802.X** régissent la communication des réseaux LAN et MAN.
- La couche 2 OSI (liaison) assure une transmission fiable : les données sont regroupées en ==trames==.`,
        },
      ],
      keys: ['10Base2 = 185 m ; 10Base5 = 500 m ; paire torsadée = 100 m', 'Cat 5 = 100 Mb/s', '802.3 Ethernet ; 802.11 Wi-Fi', 'Couche 2 = trames'],
    },
  ],
  flash: [
    ['Nombre d\'hôtes utilisables dans un /27 ?', '30 (2⁵ − 2).'],
    ['Nombre d\'hôtes utilisables dans un /23 ?', '510.'],
    ['Plage d\'hôtes de 192.168.4.96/28 ?', '192.168.4.97 à 192.168.4.110 (broadcast .111).'],
    ['Broadcast du réseau 10.0.3.96/27 ?', '10.0.3.127 (plage d\'hôtes .97 à .126).'],
    ['Première règle du VLSM ?', 'Trier les besoins du plus grand au plus petit.'],
    ['Solution pour relier deux sites de façon sécurisée ?', 'Un VPN (tunnel chiffré, ex. IPsec).'],
    ['Solution pour un serveur web accessible en interne et en externe ?', 'Le placer dans une DMZ.'],
    ['Solution pour empêcher une direction d\'accéder au local technique ?', 'Une ACL.'],
    ['Que signifie « OSPF … LOADING to FULL » ?', 'L\'adjacence OSPF avec le voisin est complètement établie.'],
    ['Commande pour afficher la table de routage ?', 'show ip route.'],
    ['Outil libre de gestion de parc ?', 'GLPI.'],
    ['Rôle principal d\'un gestionnaire de réseau ?', 'Faire fonctionner le réseau.'],
    ['Obligation éthique de l\'administrateur ?', 'L\'obligation de réserve (confidentialité).'],
    ['Étape importante avant un projet d\'installation ?', 'Le recueil des informations.'],
    ['Nom de l\'armoire qui centralise les équipements ?', 'Baie de brassage.'],
    ['Autre nom du modèle décentralisé ?', 'Le groupe de travail (workgroup).'],
    ['Architecture du modèle centralisé ?', '1/n.'],
    ['Que signifie l\'architecture 1/1 ?', 'Un utilisateur pour un compte utilisateur.'],
    ['Distance max du 10Base2 ?', '185 m.'],
    ['Distance max du 10Base5 ?', '500 m.'],
    ['Distance max d\'un segment en paire torsadée ?', '100 m.'],
    ['Quelle catégorie correspond à 100 Mb/s ?', 'Catégorie 5.'],
    ['Norme IEEE des réseaux sans fil ?', '802.11.'],
    ['Durée de vie moyenne d\'un PC de bureau ?', '3 ans.'],
    ['Avantage du routage statique ?', 'On maîtrise toutes les routes ; distance administrative 1 plus fiable.'],
  ],
  qcm: [
    { q: 'Quelle solution pour que les utilisateurs de deux sites communiquent de façon sécurisée ?', o: ['Configuration d\'un VPN', 'Configuration d\'un pare-feu', 'Configuration des ACL', 'Configuration des IP TABLES'], a: 0, e: 'Le VPN chiffre le trafic à travers Internet.' },
    { q: 'L\'adresse 10.0.3.126/27 peut être utilisée pour la DIR4 :', o: ['Vrai', 'Faux', 'Le masque est bon mais l\'adresse mauvaise', 'Pas de réponse juste'], a: 1, e: 'Un /27 ne donne que 30 hôtes : la DIR4 (63 postes) a besoin d\'un /25.' },
    { q: 'Le serveur web doit être accessible par les internes et les externes. Solution optimale ?', o: ['Pare-feu local', 'VPN', 'DMZ', 'VLAN'], a: 2, e: 'La DMZ isole les serveurs publics.' },
    { q: 'En local, solution pour empêcher les utilisateurs de la DIR1 d\'accéder au local technique ?', o: ['Pare-feu local', 'ACL', 'VPN', 'IP TABLES'], a: 1, e: 'Filtrage par ACL sur le routeur/commutateur.' },
    { q: 'Pour bien gérer son parc informatique, il faut un outil comme :', o: ['GLPI', 'InventoryClass', 'AGEIC', 'SAARI'], a: 0, e: 'GLPI = gestion libre de parc.' },
    { q: 'Administrativement parlant, un administrateur réseau est :', o: ['une machine', 'un compte utilisateur', 'une personne', 'aucune réponse'], a: 1, e: 'Vu du système, c\'est un compte.' },
    { q: 'Le rôle principal d\'un gestionnaire de réseau consiste à :', o: ['Créer les comptes', 'Faire fonctionner le réseau', 'Installer le parc'], a: 1, e: 'Garantir que le réseau fonctionne.' },
    { q: 'Sur le plan de l\'éthique, un gestionnaire de réseau doit :', o: ['Avoir l\'obligation de réserve', 'Assurer le bon fonctionnement', 'Proposer des mots de passe'], a: 0, e: 'La question porte sur l\'éthique.' },
    { q: 'Avant de se lancer dans un projet d\'installation réseau, phase importante :', o: ['Analyse du projet', 'Recueil des informations', 'Connaissance du site', 'Achat du matériel'], a: 1, e: 'On collecte d\'abord les besoins et l\'existant.' },
    { q: 'Les armoires qui centralisent les éléments réseau sont appelées :', o: ['Classeur de câbles', 'Baie de brassage', 'Armoire', 'Armoire serveur'], a: 1, e: 'Baie de brassage (rack).' },
    { q: 'L\'adresse 192.168.4.103 appartient au réseau :', o: ['192.168.4.64/192', '192.168.4.0/192', '192.168.4.96/28', '192.168.4.76/56'], a: 2, e: '.96/28 couvre .96 à .111.' },
    { q: 'Le réseau maillé le plus connu est :', o: ['Apart-net', 'Internet', 'Dark net', 'Wifi'], a: 1, e: 'Internet est un maillage de réseaux.' },
    { q: 'Le modèle décentralisé est encore appelé :', o: ['Domaine', 'Workgroup', 'Stations de travail', 'Aucune'], a: 1, e: 'Poste à poste = groupe de travail.' },
    { q: 'Le modèle centralisé est basé sur l\'architecture :', o: ['1/1', '1/3', 'n/n', '1/n'], a: 3, e: 'Un serveur, n clients.' },
    { q: 'L\'architecture 1/1 signifie :', o: ['Plusieurs comptes pour un utilisateur', 'Un utilisateur pour plusieurs comptes', 'Un utilisateur pour un compte utilisateur', 'n utilisateurs pour plusieurs comptes'], a: 2, e: '1 utilisateur ↔ 1 compte.' },
    { q: 'Un câble coaxial 10Base2 transporte le signal sur… avant atténuation :', o: ['2 km', '185 m', '2 m', '2000 m'], a: 1, e: '10Base2 = 185 m (≈ 200).' },
    { q: 'En Ethernet, deux équipements en paire torsadée non blindée doivent être distants de… avant un régénérateur :', o: ['200 m', '100 m', '185 m', '500 m'], a: 1, e: 'Limite de 100 m.' },
    { q: 'Pour la paire torsadée, 100 Mb/s correspond à la catégorie :', o: ['3', '2', '5', '4'], a: 2, e: 'Cat 5 = 100 Mb/s.' },
    { q: 'Couche OSI qui assure une transmission fiable, données regroupées en trames :', o: ['Couche 5', 'Couche 3', 'Couche 1', 'Couche 2'], a: 3, e: 'Liaison de données.' },
    { q: 'Pour faciliter la manipulation des câbles, un bon administrateur devrait :', o: ['Marquer les câbles', 'Ne rien faire', 'Définir les couleurs par bureau', 'Étiqueter les câbles'], a: 3, e: 'Étiquetage = bonne pratique standard.' },
    { q: 'Pour relier deux systèmes autonomes, on peut utiliser :', o: ['EGP', 'IS-IS', 'OSPF', 'RIPv2'], a: 0, e: 'Les autres sont des IGP.' },
    { q: 'Norme IEEE 802.11 réservée :', o: ['aux réseaux sans fil', 'aux réseaux filaires', 'aux longues distances', 'aux courtes distances'], a: 0, e: 'Wi-Fi.' },
  ],
  open: [
    {
      q: 'Réseau 10.0.0.0/21. Proposer un plan d\'adressage VLSM pour DIR1 (110), DIR2 (306), DIR3 (10), DIR4 (63), DIR5 (33), DIR6 (26).',
      pts: 5,
      model: `Trier : DIR2 306, DIR1 110, DIR4 63, DIR5 33, DIR6 26, DIR3 10.
| Direction | Préfixe | Réseau | Plage |
|---|---|---|---|
| DIR2 | /23 | 10.0.0.0 | .0.1 – .1.254 |
| DIR1 | /25 | 10.0.2.0 | .2.1 – .2.126 |
| DIR4 | /25 | 10.0.2.128 | .2.129 – .2.254 |
| DIR5 | /26 | 10.0.3.0 | .3.1 – .3.62 |
| DIR6 | /27 | 10.0.3.64 | .3.65 – .3.94 |
| DIR3 | /28 | 10.0.3.96 | .3.97 – .3.110 |
DIR4 prend un /25 car un /26 n'offre que 62 adresses. Il reste 10.0.3.112 à 10.0.7.255 pour l'évolution.`,
      keys: ['Tri décroissant', 'Bon préfixe pour chaque besoin', 'Pas de chevauchement', 'Plages correctes'],
    },
  ],
  pairs: [
    ['VPN', 'Relier deux sites'],
    ['DMZ', 'Serveur public'],
    ['ACL', 'Filtrer un accès'],
    ['GLPI', 'Gestion de parc'],
    ['10Base5', '500 m'],
    ['10Base2', '185 m'],
    ['802.3', 'Ethernet'],
    ['Workgroup', 'Modèle décentralisé'],
  ],
  order: [
    { title: 'Projet d\'installation réseau', items: ['Recueil des informations', 'Analyse', 'Dimensionnement', 'Câblage', 'Configuration et tests'] },
    { title: 'Préfixes du plus grand au plus petit réseau', items: ['/22', '/23', '/25', '/27', '/30'] },
  ],
  tf: [
    { s: 'Un /26 suffit pour 63 postes.', v: false, why: 'Un /26 offre 62 adresses utilisables.' },
    { s: 'Le routage statique a une distance administrative plus faible que le routage dynamique.', v: true, why: '1 contre 90 à 120.' },
    { s: 'Une ACL standard filtre sur l\'adresse de destination.', v: false, why: 'Sur la source uniquement.' },
    { s: 'La catégorie 5 permet 100 Mb/s.', v: true, why: '' },
    { s: 'Le workgroup est un modèle centralisé.', v: false, why: 'Il est décentralisé (poste à poste).' },
    { s: 'Un serveur dure en moyenne plus longtemps qu\'un PC de bureau.', v: true, why: '≈ 5 ans contre 3 ans.' },
  ],
  calc: ['subnet', 'vlsm'],
}
export default s
