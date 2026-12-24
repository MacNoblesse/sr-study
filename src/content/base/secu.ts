import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-auth',
      title: 'Authentification et contrôle d\'accès',
      intro: 'Prouver qui on est, puis décider ce qu\'on a le droit de faire.',
      sections: [
        {
          h: 'AAA et facteurs d\'authentification',
          body: `==AAA== : **Authentification** (qui es-tu ?), **Autorisation** (que peux-tu faire ?), **Accounting / traçabilité** (qu'as-tu fait ?).
Les facteurs :
- ce que je ==sais== : mot de passe, code PIN ;
- ce que je ==possède== : téléphone, carte, clé USB de sécurité ;
- ce que je ==suis== : empreinte, visage.
La ==MFA== (authentification multifacteur) combine au moins deux facteurs **de types différents**. Deux mots de passe ne font pas une MFA.`,
        },
        {
          h: 'Les protocoles',
          body: `| Protocole | Usage | À retenir |
|---|---|---|
| ==RADIUS== | Wi-Fi entreprise, VPN | UDP 1812/1813, chiffre seulement le mot de passe |
| ==TACACS+== | administration des équipements Cisco | TCP 49, chiffre tout, sépare les trois A |
| ==Kerberos== | domaine Active Directory | tickets délivrés par le KDC, horloges synchronisées |
| ==802.1X== | contrôle d'accès aux ports | supplicant, authentificateur (switch, AP), serveur RADIUS |
| LDAP | annuaire | TCP 389, LDAPS 636 |`,
        },
        {
          h: 'Les modèles de contrôle d\'accès',
          body: `- ==DAC== (discrétionnaire) : le propriétaire décide (droits Linux, NTFS).
- ==MAC== (obligatoire) : des niveaux de classification imposés (Confidentiel, Secret), utilisés dans l'armée, SELinux.
- ==RBAC== (par rôle) : les droits sont donnés à des rôles (comptable, technicien), pas aux personnes.
Principes : ==moindre privilège== (seulement les droits nécessaires) et ==séparation des tâches==.`,
        },
      ],
      keys: ['AAA : authentification, autorisation, traçabilité', 'Savoir, posséder, être ; MFA = types différents', 'RADIUS UDP ; TACACS+ TCP 49 chiffre tout', 'Kerberos = tickets AD', 'DAC, MAC, RBAC ; moindre privilège'],
      kind: 'base',
    },
    {
      id: 'b-malwares',
      title: 'Logiciels malveillants et bonnes pratiques',
      intro: 'Reconnaître les familles de malwares et s\'en protéger.',
      sections: [
        {
          h: 'Les familles',
          body: `| Malware | Ce qu'il fait |
|---|---|
| ==Virus== | s'attache à un fichier et ==a besoin d'une action humaine== pour se propager |
| ==Ver== (worm) | se propage ==tout seul== par le réseau |
| ==Cheval de Troie== | se fait passer pour un logiciel utile, ouvre une porte |
| ==Rançongiciel== (ransomware) | chiffre les données et réclame une rançon |
| Logiciel espion (spyware), keylogger | vole des informations, enregistre les frappes |
| ==Rootkit== | se cache au cœur du système |
| Botnet | réseau de machines zombies pilotées à distance (DDoS, spam) |`,
        },
        {
          h: 'L\'ingénierie sociale',
          body: `Elle exploite l'humain plutôt que la technique :
- ==Hameçonnage (phishing)== : faux courriel ou faux site pour voler des identifiants ; ciblé = spear phishing.
- **Vishing** (par téléphone), **smishing** (par SMS).
- **Usurpation** : se faire passer pour le support informatique.
La meilleure défense est la ==sensibilisation des utilisateurs==.`,
        },
        {
          h: 'Les bonnes pratiques',
          body: `- ==Mises à jour== régulières (correctifs de sécurité).
- Antivirus / EDR à jour.
- Mots de passe longs et uniques, gestionnaire de mots de passe, MFA.
- ==Sauvegardes hors ligne== : c'est la vraie parade contre les rançongiciels.
- Moindre privilège : pas de travail quotidien en administrateur.
- ==Défense en profondeur== : plusieurs couches de protection (pare-feu, IDS, antivirus, formation).`,
        },
      ],
      keys: ['Virus : action humaine ; ver : tout seul', 'Cheval de Troie, rançongiciel, rootkit, botnet', 'Phishing = ingénierie sociale', 'Sauvegardes hors ligne contre les rançongiciels', 'Défense en profondeur'],
      kind: 'base',
    },
  ],
  flash: [
    ['Que signifie AAA ?', 'Authentification, autorisation, accounting (traçabilité).'],
    ['Les trois types de facteurs d\'authentification ?', 'Ce que je sais, ce que je possède, ce que je suis.'],
    ['Mot de passe + code PIN = MFA ?', 'Non : deux facteurs du même type (ce que je sais).'],
    ['RADIUS ou TACACS+ : lequel chiffre tout le paquet ?', 'TACACS+.'],
    ['Port de TACACS+ ?', 'TCP 49.'],
    ['Sur quoi repose Kerberos ?', 'Des tickets délivrés par le KDC (le contrôleur de domaine).'],
    ['Les trois acteurs de 802.1X ?', 'Le supplicant (client), l\'authentificateur (switch ou AP), le serveur d\'authentification (RADIUS).'],
    ['Qu\'est-ce que le RBAC ?', 'Un contrôle d\'accès où les droits sont attribués à des rôles.'],
    ['Différence virus / ver ?', 'Le virus a besoin d\'une action humaine ; le ver se propage seul par le réseau.'],
    ['Qu\'est-ce qu\'un rançongiciel ?', 'Un malware qui chiffre les données et demande une rançon.'],
    ['Meilleure parade contre un rançongiciel ?', 'Des sauvegardes hors ligne testées.'],
    ['Qu\'est-ce que la défense en profondeur ?', 'Empiler plusieurs couches de protection indépendantes.'],
  ],
  qcm: [
    { q: 'Une empreinte digitale est un facteur :', o: ['de connaissance', 'de possession', 'inhérent (ce que je suis)', 'de localisation'], a: 2, e: '' },
    { q: 'Le protocole d\'authentification par défaut d\'Active Directory :', o: ['RADIUS', 'Kerberos', 'TACACS+', 'NTLMv1'], a: 1, e: '' },
    { q: 'Le malware qui se propage seul par le réseau :', o: ['virus', 'ver', 'cheval de Troie', 'spyware'], a: 1, e: '' },
    { q: 'SELinux applique un contrôle :', o: ['DAC', 'MAC', 'RBAC', 'ACL'], a: 1, e: 'Obligatoire, imposé par la politique.' },
    { q: 'Un faux courriel de la banque qui demande vos identifiants :', o: ['DDoS', 'phishing', 'rootkit', 'ARP spoofing'], a: 1, e: '' },
  ],
  tf: [
    { s: 'RADIUS chiffre l\'ensemble du paquet.', v: false, why: 'Seulement le mot de passe ; TACACS+ chiffre tout.' },
    { s: 'Le moindre privilège consiste à donner seulement les droits nécessaires.', v: true, why: '' },
  ],
  pairs: [['RADIUS', 'UDP 1812'], ['TACACS+', 'TCP 49'], ['Ver', 'Propagation autonome'], ['RBAC', 'Droits par rôle']],
}
export default b
