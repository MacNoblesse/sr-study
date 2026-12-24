import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-noyau',
      title: 'Noyau, appels système et démarrage',
      intro: 'Ce qui se passe entre l\'allumage et l\'invite de commande.',
      sections: [
        {
          h: 'Le noyau et les deux modes',
          body: `Le ==noyau== (kernel) gère le processeur, la mémoire, les périphériques et les fichiers.
- ==Mode noyau== : toutes les instructions sont permises.
- ==Mode utilisateur== : les programmes n'accèdent pas directement au matériel.
Pour demander un service au noyau, un programme fait un ==appel système== (\`open\`, \`read\`, \`write\`, \`fork\`, \`exec\`), qui provoque le passage en mode noyau.
Types de noyaux : ==monolithique== (tout dans le noyau, rapide : Linux), ==micro-noyau== (le minimum dans le noyau, le reste en services : Minix), **hybride** (Windows NT, macOS).`,
        },
        {
          h: 'Le démarrage de Linux',
          body: `1. ==BIOS ou UEFI== : test du matériel (POST), puis recherche d'un disque amorçable.
2. ==Chargeur d'amorçage== (GRUB) : lit sa configuration et charge le noyau et l'initramfs.
3. **Noyau** : détecte le matériel, monte la racine \`/\`.
4. Premier processus ==PID 1== : \`systemd\` (anciennement \`init\`).
5. systemd démarre les services jusqu'à la **cible** voulue (multi-user.target, graphical.target).
Anciens niveaux d'exécution (runlevels) : 0 arrêt, 1 mono-utilisateur, 3 multi-utilisateur texte, 5 graphique, 6 redémarrage.`,
        },
      ],
      keys: ['Mode noyau / mode utilisateur', 'Appel système = passage en mode noyau', 'Monolithique (Linux), micro-noyau, hybride', 'BIOS/UEFI → GRUB → noyau → systemd (PID 1)', 'Runlevels 0, 1, 3, 5, 6'],
      kind: 'base',
    },
    {
      id: 'b-services',
      title: 'Services, paquets et journaux',
      intro: 'Les commandes d\'administration de tous les jours.',
      sections: [
        {
          h: 'Gérer les services avec systemd',
          body: `\`\`\`
systemctl start ssh       # démarrer
systemctl stop ssh        # arrêter
systemctl restart ssh     # redémarrer
systemctl enable ssh      # lancer au démarrage
systemctl status ssh      # état
journalctl -u ssh         # journaux du service
\`\`\`
Les fichiers de service sont dans \`/etc/systemd/system/\` et \`/lib/systemd/system/\`.`,
        },
        {
          h: 'Installer des logiciels',
          body: `| Famille | Paquets | Outil bas niveau | Outil haut niveau |
|---|---|---|---|
| Debian, Ubuntu | ==.deb== | \`dpkg\` | ==\`apt\`== |
| Red Hat, CentOS, Fedora | ==.rpm== | \`rpm\` | ==\`dnf\` / \`yum\`== |
\`apt update\` met à jour la liste des paquets, \`apt upgrade\` met à jour les logiciels, \`apt install nginx\` installe.
L'outil haut niveau ==gère les dépendances== et télécharge depuis les dépôts.`,
        },
        {
          h: 'Journaux et surveillance',
          body: `- Journaux dans ==/var/log/== : \`syslog\` ou \`messages\`, \`auth.log\` (connexions).
- \`tail -f /var/log/syslog\` : suivre en direct.
- \`top\` / \`htop\` : processus et charge ; \`free -h\` : mémoire ; \`df -h\` : espace disque ; \`du -sh dossier\` : taille d'un dossier.
- \`uptime\` : depuis quand la machine tourne et charge moyenne.`,
        },
      ],
      keys: ['systemctl start / enable / status', 'journalctl -u service', 'Debian : .deb, apt ; Red Hat : .rpm, dnf', 'Journaux dans /var/log', 'df -h, free -h, top'],
      kind: 'base',
    },
  ],
  flash: [
    ['Qu\'est-ce qu\'un appel système ?', 'Une demande de service au noyau par un programme, qui fait passer le processeur en mode noyau.'],
    ['Différence noyau monolithique / micro-noyau ?', 'Monolithique : tous les services dans le noyau. Micro-noyau : le minimum dans le noyau, le reste en services utilisateur.'],
    ['Linux a-t-il un noyau monolithique ?', 'Oui (modulaire).'],
    ['Étapes du démarrage Linux ?', 'BIOS/UEFI, GRUB, noyau, systemd (PID 1), services.'],
    ['Quel est le processus de PID 1 ?', 'systemd (ou init).'],
    ['Runlevel 6 ?', 'Redémarrage.'],
    ['Lancer un service au démarrage ?', 'systemctl enable nom'],
    ['Voir les journaux d\'un service ?', 'journalctl -u nom'],
    ['Gestionnaire de paquets de Debian / Ubuntu ?', 'apt (et dpkg en bas niveau).'],
    ['Espace disque libre ?', 'df -h'],
  ],
  qcm: [
    { q: 'Le chargeur d\'amorçage le plus courant sous Linux :', o: ['systemd', 'GRUB', 'BIOS', 'initramfs'], a: 1, e: '' },
    { q: 'Commande qui installe un paquet sur CentOS :', o: ['apt install', 'dnf install', 'dpkg -i', 'pacman -S'], a: 1, e: '' },
    { q: 'Où se trouvent les journaux système ?', o: ['/etc/log', '/var/log', '/tmp/log', '/usr/log'], a: 1, e: '' },
    { q: 'Le runlevel du mode graphique :', o: ['1', '3', '5', '6'], a: 2, e: '' },
    { q: 'Windows NT a un noyau :', o: ['monolithique', 'micro-noyau', 'hybride', 'exokernel'], a: 2, e: '' },
  ],
  tf: [
    { s: 'Un programme en mode utilisateur peut accéder directement au matériel.', v: false, why: 'Il passe par un appel système.' },
    { s: 'apt gère les dépendances, dpkg non.', v: true, why: '' },
  ],
  pairs: [['GRUB', 'Chargeur d\'amorçage'], ['PID 1', 'systemd'], ['.deb', 'apt'], ['.rpm', 'dnf']],
}
export default b
