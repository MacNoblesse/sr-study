import type { Subject } from '../types'

const s: Subject = {
  id: 'adminsys',
  title: 'Administration systèmes',
  short: 'Admin systèmes',
  semester: 'S5',
  ue: 'Management des systèmes et réseaux',
  tags: ['Windows Server', 'DHCP', 'DNS', 'AD', 'IIS', 'Linux'],
  format: '1 h 30 · 10 questions de cours à barème (0,5 à 4 pts) + 1,5 pt de présentation.',
  patterns: [
    { src: 'Mars 2021', what: 'Configuration minimale de Windows Server 2016, les 3 types d\'installation, installation avec expérience utilisateur.' },
    { src: 'Mars 2021', what: 'Rôle et fonctionnement du DHCP (4 pts), installation en Server Core, 3 options de serveur, exclusion vs réservation.' },
    { src: 'Mars 2021', what: 'IIS : étapes pour accepter les fichiers .php (4 pts). Forêt vs arbre AD. Les 2 modes de configuration du DNS.' },
  ],
  chapters: [
    {
      id: 'ws2016',
      title: 'Installer Windows Server 2016',
      intro: 'Prérequis et choix du type d\'installation.',
      sections: [
        {
          h: 'Configuration minimale',
          body: `| Élément | Minimum |
|---|---|
| Processeur | ==1,4 GHz 64 bits== (NX, DEP, SLAT) |
| RAM | ==512 Mo== (Server Core) · 2 Go (expérience utilisateur) |
| Disque | ==32 Go== |
| Réseau | carte Ethernet 1 Gb/s |`,
        },
        {
          h: 'Les trois types d\'installation',
          body: `- **Server Core** : ==sans interface graphique==, administré en ligne de commande / PowerShell ou à distance. Plus léger, moins de mises à jour, plus sûr.
- **Serveur avec expérience utilisateur** (Desktop Experience) : ==interface graphique complète== (bureau, Gestionnaire de serveur, MMC). Plus simple, mais plus gourmand et plus exposé.
- **Nano Server** : version minimale, pour conteneurs et cloud, administrée uniquement à distance.
Éditions : Essentials, Standard (2 VM), Datacenter (VM illimitées).`,
        },
      ],
      keys: ['1,4 GHz 64 bits · 512 Mo · 32 Go', 'Core = sans GUI ; Desktop Experience = GUI ; Nano = minimal'],
    },
    {
      id: 'dhcp',
      title: 'Le service DHCP',
      intro: 'Distribuer automatiquement la configuration IP.',
      sections: [
        {
          h: 'Rôle et fonctionnement',
          body: `Le **DHCP** attribue automatiquement aux clients une ==adresse IP, un masque, une passerelle, des serveurs DNS== pour une durée limitée (le **bail**).
Fonctionnement en 4 étapes, ==DORA== :
1. **Discover** : le client diffuse une demande (broadcast).
2. **Offer** : le serveur propose une adresse.
3. **Request** : le client demande l'adresse proposée.
4. **Ack** : le serveur confirme le bail.
À 50 % du bail, le client tente de le renouveler. Ports UDP **67** (serveur) et **68** (client).
[[schema:dora]]`,
        },
        {
          h: 'Installation et options',
          body: `En **Server Core**, en PowerShell :
\`\`\`
Install-WindowsFeature DHCP -IncludeManagementTools
Add-DhcpServerv4Scope -Name "LAN" -StartRange 192.168.1.100 -EndRange 192.168.1.200 -SubnetMask 255.255.255.0
Set-DhcpServerv4OptionValue -Router 192.168.1.1 -DnsServer 192.168.1.10
\`\`\`
Il faut aussi **autoriser** le serveur dans l'Active Directory.
Options courantes de la console DHCP : ==003 Routeur== (passerelle), ==006 Serveurs DNS==, ==015 Nom de domaine DNS==, 044 serveurs WINS.
Niveaux d'options : serveur, étendue, réservation.`,
        },
        {
          h: 'Exclusion ou réservation ?',
          body: `- **Exclusion** : une plage d'adresses de l'étendue que le serveur ==ne distribuera jamais== (pour les équipements en IP fixe : serveurs, imprimantes).
- **Réservation** : une adresse ==toujours donnée au même client==, reconnu par son **adresse MAC**.
Différence nette : l'exclusion retire l'adresse de la distribution ; la réservation la distribue mais toujours à la même machine.`,
        },
      ],
      keys: ['DORA : Discover, Offer, Request, Ack', 'Install-WindowsFeature DHCP -IncludeManagementTools', 'Options 003, 006, 015', 'Exclusion = jamais distribuée ; réservation = même MAC'],
    },
    {
      id: 'ad-dns',
      title: 'Active Directory et DNS',
      intro: 'L\'annuaire et la résolution de noms.',
      sections: [
        {
          h: 'Domaine, arbre, forêt',
          body: `- **Domaine** : unité d'administration (comptes, ordinateurs, stratégies), géré par un contrôleur de domaine.
- **Arbre** : ensemble de domaines qui partagent un ==espace de noms contigu== (iai.cm, sr.iai.cm, gl.iai.cm).
- **Forêt** : ensemble d'un ou plusieurs arbres qui partagent le ==même schéma et le même catalogue global==, mais avec des espaces de noms différents (iai.cm et esoft.local).
Les domaines d'une forêt sont reliés par des **approbations** transitives.
Autres objets : unités d'organisation (OU), GPO, groupes.
[[schema:ad-forest]]`,
        },
        {
          h: 'Le DNS',
          body: `Le DNS traduit un **nom** en **adresse IP**. Deux types de zones (deux modes de configuration fréquents à l'examen) :
- **Zone de recherche directe** : nom → IP (enregistrements A, AAAA, CNAME, MX).
- **Zone de recherche inversée** : IP → nom (enregistrements PTR).
Selon le stockage, une zone est **principale** (lecture/écriture), **secondaire** (copie en lecture seule) ou **intégrée à Active Directory** (répliquée avec l'AD).
Modes de requête : **récursive** (le serveur doit donner la réponse finale) et **itérative** (il renvoie vers un autre serveur).
[[schema:dns]]`,
        },
      ],
      keys: ['Arbre = espace de noms contigu', 'Forêt = un ou plusieurs arbres, même schéma', 'DNS : zone directe (A) et inversée (PTR)'],
    },
    {
      id: 'iis',
      title: 'IIS et PHP',
      intro: 'Héberger un site web sous Windows Server.',
      sections: [
        {
          h: 'Définition et étapes PHP',
          body: `**IIS** (Internet Information Services) est le ==serveur web de Microsoft== (HTTP, HTTPS, FTP).
Étapes pour qu'il exécute les fichiers **.php** :
1. Installer le rôle **Serveur Web (IIS)** avec la fonctionnalité ==CGI== (qui active FastCGI).
2. Télécharger et décompresser **PHP** (version non thread-safe), ex. dans C:\\PHP, et configurer **php.ini**.
3. Dans le Gestionnaire IIS → **Mappages de gestionnaires** → « Ajouter un mappage de module » : chemin ==*.php==, module **FastCgiModule**, exécutable **C:\\PHP\\php-cgi.exe**.
4. Ajouter **index.php** dans les **Documents par défaut**.
5. Redémarrer IIS (\`iisreset\`) et tester avec une page \`<?php phpinfo(); ?>\`.`,
        },
      ],
      keys: ['IIS = serveur web Microsoft', 'Rôle IIS + CGI', 'Mappage *.php → FastCgiModule → php-cgi.exe', 'index.php en document par défaut'],
    },
    {
      id: 'linux',
      title: 'Administration Linux de base',
      intro: 'Comptes, droits et services, utiles aussi en SE avancé et programmation système.',
      sections: [
        {
          h: 'Commandes essentielles',
          body: `\`\`\`
useradd -m toto1 && passwd toto1     # créer un compte
usermod -aG mysql resbackup          # ajouter à un groupe
chmod 750 fichier ; chown toto2:toto2 fichier
systemctl status|start|enable ssh    # gérer un service
ip a ; ip route ; ss -tulpn          # réseau
crontab -e                           # tâches planifiées
\`\`\`
Fichiers clés : **/etc/passwd** (comptes), **/etc/shadow** (mots de passe hachés), **/etc/group**, **/etc/hosts**, **/etc/fstab**.`,
        },
      ],
      keys: ['/etc/passwd et /etc/shadow', 'chmod / chown', 'systemctl pour les services'],
    },
  ],
  flash: [
    ['Configuration minimale de Windows Server 2016 ?', 'Processeur 1,4 GHz 64 bits, 512 Mo de RAM (2 Go avec GUI), 32 Go de disque.'],
    ['Trois types d\'installation de Windows Server 2016 ?', 'Server Core, Serveur avec expérience utilisateur, Nano Server.'],
    ['Différence Server Core et expérience utilisateur ?', 'Core : sans interface graphique, plus léger et sûr. Expérience utilisateur : interface graphique complète.'],
    ['Rôle du DHCP ?', 'Attribuer automatiquement adresse IP, masque, passerelle et DNS pour une durée (bail).'],
    ['Les 4 étapes du DHCP ?', 'DORA : Discover, Offer, Request, Acknowledge.'],
    ['Ports utilisés par le DHCP ?', 'UDP 67 (serveur) et 68 (client).'],
    ['Commande d\'installation du DHCP en Server Core ?', 'Install-WindowsFeature DHCP -IncludeManagementTools.'],
    ['Trois options de serveur DHCP ?', '003 Routeur, 006 Serveurs DNS, 015 Nom de domaine DNS.'],
    ['Différence exclusion et réservation ?', 'Exclusion : adresse jamais distribuée. Réservation : adresse toujours donnée au même client (MAC).'],
    ['Qu\'est-ce qu\'un arbre AD ?', 'Un ensemble de domaines avec un espace de noms contigu.'],
    ['Qu\'est-ce qu\'une forêt AD ?', 'Un ou plusieurs arbres partageant le même schéma et catalogue global.'],
    ['Zone DNS directe et inversée ?', 'Directe : nom → IP (A). Inversée : IP → nom (PTR).'],
    ['Requête DNS récursive vs itérative ?', 'Récursive : le serveur rend la réponse finale. Itérative : il renvoie vers un autre serveur.'],
    ['Qu\'est-ce qu\'IIS ?', 'Internet Information Services, le serveur web de Microsoft.'],
    ['Fonctionnalité IIS nécessaire pour PHP ?', 'CGI (FastCGI).'],
    ['Mappage de gestionnaire pour PHP ?', '*.php → FastCgiModule → php-cgi.exe.'],
    ['Que contient /etc/shadow ?', 'Les mots de passe hachés des comptes.'],
    ['Enregistrement DNS d\'un serveur de messagerie ?', 'MX.'],
    ['Enregistrement DNS d\'un alias ?', 'CNAME.'],
    ['Pourquoi autoriser un serveur DHCP dans l\'AD ?', 'Pour éviter qu\'un serveur DHCP non autorisé distribue des adresses dans le domaine.'],
  ],
  qcm: [
    { q: 'RAM minimale de Windows Server 2016 en Server Core ?', o: ['256 Mo', '512 Mo', '2 Go', '4 Go'], a: 1, e: '512 Mo ; 2 Go avec l\'interface graphique.' },
    { q: 'Quelle étape DHCP est diffusée en broadcast par le client au départ ?', o: ['Offer', 'Discover', 'Ack', 'Release'], a: 1, e: 'Le client n\'a pas encore d\'IP.' },
    { q: 'L\'option DHCP 003 correspond à :', o: ['Serveurs DNS', 'Routeur (passerelle)', 'Nom de domaine', 'WINS'], a: 1, e: '006 DNS, 015 domaine.' },
    { q: 'Une réservation DHCP repose sur :', o: ['le nom d\'hôte', 'l\'adresse MAC', 'le port', 'le SID'], a: 1, e: 'Le serveur reconnaît la MAC du client.' },
    { q: 'Les domaines iai.cm et sr.iai.cm forment :', o: ['une forêt de deux arbres', 'un arbre', 'deux forêts', 'une OU'], a: 1, e: 'Espace de noms contigu.' },
    { q: 'Un enregistrement PTR se trouve dans :', o: ['une zone directe', 'une zone inversée', 'le fichier hosts', 'une GPO'], a: 1, e: 'IP → nom.' },
    { q: 'Le module IIS utilisé pour PHP est :', o: ['StaticFileModule', 'FastCgiModule', 'IsapiModule', 'UrlRewrite'], a: 1, e: 'Avec php-cgi.exe.' },
    { q: 'Quel type d\'installation n\'a pas d\'interface graphique ?', o: ['Expérience utilisateur', 'Server Core', 'Essentials', 'Datacenter'], a: 1, e: 'Core = ligne de commande.' },
    { q: 'Un serveur DHCP renouvelle le bail du client à :', o: ['25 %', '50 %', '87,5 % seulement', '100 %'], a: 1, e: 'T1 = 50 % (puis 87,5 %).' },
    { q: 'Fichier Linux contenant la liste des comptes :', o: ['/etc/shadow', '/etc/passwd', '/etc/hosts', '/etc/fstab'], a: 1, e: 'shadow contient les hachés.' },
  ],
  open: [
    {
      q: 'Donner le rôle et le fonctionnement du service DHCP. (4 pts)',
      pts: 4,
      model: `**Rôle** : attribuer automatiquement aux postes une configuration IP (adresse, masque, passerelle, DNS) pour une durée limitée appelée bail, ce qui évite les doublons et les erreurs de saisie.
**Fonctionnement (DORA)** :
1. Discover : le client diffuse une demande en broadcast (UDP 67).
2. Offer : le serveur propose une adresse libre de l'étendue.
3. Request : le client accepte l'offre.
4. Ack : le serveur confirme et enregistre le bail.
Le client renouvelle son bail à 50 % de sa durée.`,
      keys: ['Configuration automatique', 'Notion de bail', 'Les 4 messages DORA', 'Renouvellement'],
    },
    {
      q: 'Après avoir défini IIS, donner les étapes de sa configuration pour qu\'il accepte les fichiers PHP. (4 pts)',
      pts: 4,
      model: `IIS est le serveur web de Microsoft.
1. Installer le rôle Serveur Web (IIS) avec la fonctionnalité CGI.
2. Installer PHP (non thread-safe) et configurer php.ini.
3. Mappages de gestionnaires → Ajouter un mappage de module : *.php, FastCgiModule, php-cgi.exe.
4. Ajouter index.php aux documents par défaut.
5. Redémarrer IIS et tester avec phpinfo().`,
      keys: ['Définition', 'Rôle + CGI', 'Mappage *.php', 'Document par défaut', 'Test'],
    },
    {
      q: 'Quelle différence entre une forêt et un arbre ? (2 pts)',
      pts: 2,
      model: `Un **arbre** est un ensemble de domaines hiérarchisés qui partagent un espace de noms DNS contigu (ex. iai.cm et sr.iai.cm).
Une **forêt** regroupe un ou plusieurs arbres qui partagent le même schéma et catalogue global, mais pas forcément le même espace de noms (ex. iai.cm et esoft.local). La forêt est la limite de sécurité de l'AD.`,
      keys: ['Arbre : noms contigus', 'Forêt : plusieurs arbres, schéma commun'],
    },
  ],
  pairs: [
    ['Discover', 'Le client cherche un serveur'],
    ['Offer', 'Le serveur propose une IP'],
    ['Option 006', 'Serveurs DNS'],
    ['Réservation', 'Même IP pour une MAC'],
    ['Exclusion', 'IP jamais distribuée'],
    ['PTR', 'IP vers nom'],
    ['IIS', 'Serveur web Microsoft'],
    ['Server Core', 'Sans interface graphique'],
  ],
  order: [
    { title: 'Messages DHCP', items: ['Discover', 'Offer', 'Request', 'Ack'] },
    { title: 'Configurer PHP sur IIS', items: ['Installer IIS + CGI', 'Installer PHP', 'Mapper *.php', 'Ajouter index.php', 'Redémarrer et tester'] },
  ],
  tf: [
    { s: 'Une adresse exclue peut être attribuée par réservation.', v: false, why: 'Exclue = jamais distribuée par le serveur.' },
    { s: 'Server Core consomme moins de ressources que l\'expérience utilisateur.', v: true, why: 'Pas d\'interface graphique.' },
    { s: 'Une forêt peut contenir plusieurs arbres.', v: true, why: '' },
    { s: 'La zone inversée traduit un nom en adresse IP.', v: false, why: 'C\'est la zone directe.' },
    { s: 'Le DHCP utilise TCP.', v: false, why: 'Il utilise UDP 67/68.' },
  ],
}
export default s
