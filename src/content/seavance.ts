import type { Subject } from '../types'

const s: Subject = {
  id: 'seavance',
  title: 'Système d\'exploitation avancé',
  short: 'SE avancé',
  semester: 'S5',
  ue: 'Système d\'exploitation',
  tags: ['Signaux', 'Interruptions', 'Sockets', 'Droits Linux', 'Threads'],
  format: '2 h · Exercice 1 (12 pts) de cours : signaux, interruptions, ordonnanceurs ; Exercice 2 (8 pts) : sockets et manipulation Linux.',
  patterns: [
    { src: 'Mars 2021', what: 'Définir signal, interruption, pipe, socket ; ce qu\'affiche ps -aux ; préemption et famille d\'ordonnanceurs ; multithreading sous Linux.' },
    { src: 'Mars 2021', what: 'Déroulement d\'une interruption dans un système non hiérarchisé ; point interruptible ; déroutement vs interruption ; SIGKILL, SIGILL, kill -9 ; dump core.' },
    { src: 'Mars 2021', what: 'socket() et bind(), client vers un serveur de fichiers sur le port 21 en TCP, domaines de sockets, composantes d\'une communication.' },
    { src: 'Mars 2021', what: '« Tout est fichier » ; créer toto1 et toto2, droits sur fichier1.txt, chmod, chown, chmod g-w, lien symbolique.' },
  ],
  chapters: [
    {
      id: 'interruptions',
      title: 'Interruptions, déroutements et signaux',
      intro: 'Comment le système réagit aux événements.',
      sections: [
        {
          h: 'Définitions',
          body: `- **Interruption** : signal ==matériel asynchrone== envoyé au processeur par un périphérique (clavier, disque, horloge) pour demander un traitement. Elle est externe au programme en cours.
- **Déroutement (trap)** : événement ==synchrone, interne==, provoqué par l'instruction en cours (division par zéro, instruction illégale, défaut de page, appel système).
- **Analogie** : les deux suspendent le programme, sauvegardent le contexte et lancent une routine de traitement via un vecteur. **Différence** : l'interruption vient de l'extérieur et peut arriver n'importe quand ; le déroutement est causé par le programme lui-même et se reproduit à l'identique.
- **Signal** : ==interruption logicielle== envoyée à un processus (par le noyau ou un autre processus) pour l'informer d'un événement.
- **Point interruptible** : instant où le processeur peut prendre en compte une interruption, en général ==à la fin d'une instruction==. Conditions : interruption non masquée, niveau de priorité suffisant, processeur en état interruptible.`,
        },
        {
          h: 'Déroulement d\'une interruption (système non hiérarchisé)',
          body: `1. Le périphérique lève l'interruption.
2. Le processeur ==termine l'instruction en cours== (point interruptible).
3. Il ==sauvegarde le contexte== (compteur ordinal, registres, mot d'état) et masque les interruptions (dans un système non hiérarchisé, une seule à la fois).
4. Il identifie la source et ==saute à la routine== d'interruption (vecteur d'interruptions).
5. La routine traite l'événement.
6. Le contexte est ==restauré== et le programme interrompu ==reprend== là où il s'était arrêté.`,
        },
        {
          h: 'Les signaux à connaître',
          body: `| Signal | N° | Sens |
|---|---|---|
| SIGINT | 2 | Ctrl+C |
| SIGILL | 4 | ==instruction illégale== (le processus a exécuté une instruction invalide) |
| SIGKILL | 9 | ==tuer sans condition== : ne peut être ni ignoré ni intercepté |
| SIGSEGV | 11 | accès mémoire invalide |
| SIGTERM | 15 | demande polie de terminaison |
| SIGCHLD | 17 | un fils s'est terminé |
\`kill -9 17002\` envoie **SIGKILL** au processus de PID 17002 : il est tué immédiatement.
**Dump core** : fichier contenant ==l'image mémoire d'un processus au moment de son plantage==. Il sert au **débogage** (gdb programme core).`,
        },
      ],
      keys: ['Interruption : matérielle, asynchrone, externe', 'Déroutement : synchrone, causé par l\'instruction', 'Signal : interruption logicielle vers un processus', 'kill -9 = SIGKILL, ne peut pas être intercepté'],
    },
    {
      id: 'ipc',
      title: 'Processus, threads et communication',
      intro: 'ps, ordonnanceurs, threads, tubes et sockets.',
      sections: [
        {
          h: 'ps -aux et ordonnancement',
          body: `\`ps -aux\` liste ==tous les processus de tous les utilisateurs== avec : **USER**, **PID**, **%CPU**, **%MEM**, **VSZ** (mémoire virtuelle), **RSS** (mémoire réelle), **TTY**, **STAT** (état : R, S, D, Z, T), **START**, **TIME**, **COMMAND**.
Un processus suspendu au profit d'un autre : c'est la **préemption**. La famille d'ordonnanceurs en charge est celle des ==ordonnanceurs préemptifs== (Round Robin, priorités, sous Linux **CFS**).`,
        },
        {
          h: 'Multithreading sous Linux',
          body: `Un **thread** est un fil d'exécution à l'intérieur d'un processus : les threads ==partagent la mémoire, les fichiers ouverts== mais ont chacun leur pile et leurs registres.
Sous Linux, un thread est une **tâche** du noyau créée avec \`clone()\` en partageant l'espace mémoire ; la bibliothèque **NPTL** fournit l'API POSIX \`pthread_create\`, \`pthread_join\`, \`pthread_mutex_lock\`.
Avantages : création rapide, communication facile, parallélisme sur plusieurs cœurs.`,
        },
        {
          h: 'Pipe et socket',
          body: `- **Pipe (tube)** : canal de communication ==unidirectionnel== entre processus (FIFO d'octets). Anonyme (\`pipe()\`, entre père et fils) ou nommé (\`mkfifo\`). Ex. \`ls | grep txt\`.
- **Socket** : ==extrémité d'une communication== bidirectionnelle entre processus, locale ou à travers le réseau.
- Rôles : \`socket()\` ==crée la socket== (domaine, type, protocole) ; \`bind()\` ==l'associe à une adresse IP et un port==.
- **Domaines** : ==AF_INET / AF_INET6== (réseau Internet), ==AF_UNIX== (communication locale sur la même machine).
- **Composantes** d'une communication client-serveur : adresse IP et port du serveur, adresse IP et port du client, protocole (TCP/UDP).
Client TCP vers un serveur de fichiers (port 21, FTP) : \`socket(AF_INET, SOCK_STREAM, 0)\` → remplir l'adresse du serveur (IP, port 21) → \`connect()\` → \`send()/recv()\` → \`close()\`. Le serveur, lui, fait \`socket\`, \`bind\`, \`listen\`, \`accept\`.
[[schema:sockets]]`,
        },
      ],
      keys: ['ps -aux : USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND', 'Thread : partage la mémoire du processus', 'socket() crée, bind() associe IP + port', 'AF_INET (réseau), AF_UNIX (local)'],
    },
    {
      id: 'fichiers',
      title: '« Tout est fichier » et droits Linux',
      intro: 'L\'exercice pratique qui vaut 4 points.',
      sections: [
        {
          h: 'Tout est fichier',
          body: `Sous Linux, ==tout est représenté comme un fichier== : fichiers ordinaires, répertoires, périphériques (\`/dev/sda\`, \`/dev/tty\`), tubes, sockets, et même des infos du noyau (\`/proc\`). On utilise donc les mêmes appels (\`open\`, \`read\`, \`write\`, \`close\`) pour tout, ce qui simplifie la programmation.`,
        },
        {
          h: 'L\'exercice type pas à pas',
          body: `\`\`\`bash
# a. créer les comptes
sudo useradd -m toto1 ; sudo passwd toto1     # toto1*&2021
sudo useradd -m toto2 ; sudo passwd toto2     # toto2*2020&
# les mots de passe (hachés) sont stockés dans /etc/shadow
# b. se connecter en toto1 et créer le fichier
su - toto1
touch fichier1.txt ; ls -l fichier1.txt       # -rw-r--r-- (umask 022)
# c. tous les droits, puis retirer l'exécution
chmod 777 fichier1.txt
chmod a-x fichier1.txt                        # possible : toto1 est propriétaire
# d. toto2 propriétaire + groupe, groupe sans écriture
sudo chown toto2:toto2 fichier1.txt
sudo chmod g-w fichier1.txt
# e. lien symbolique dans le répertoire de toto2
sudo ln -s /home/toto1/fichier1.txt /home/toto2/fichier1.txt
\`\`\`
Retirer un droit est possible ==si on est propriétaire du fichier (ou root)==. \`chown\` nécessite les droits root.`,
        },
        {
          h: 'Lire les droits',
          body: `\`-rwxr-x---\` : type (- fichier, d répertoire, l lien) puis 3 triplets ==propriétaire / groupe / autres==.
r = 4, w = 2, x = 1 → rwxr-x--- = **750**. 644 = rw-r--r--, 755 = rwxr-xr-x.
**umask 022** : les fichiers sont créés en 644, les répertoires en 755.`,
        },
      ],
      keys: ['Tout est fichier : mêmes appels pour périphériques, tubes, sockets', 'Mots de passe dans /etc/shadow', 'r=4 w=2 x=1 ; propriétaire/groupe/autres', 'chmod a-x, chown u:g, ln -s'],
    },
  ],
  flash: [
    ['Définir une interruption.', 'Signal matériel asynchrone envoyé au processeur par un périphérique pour demander un traitement.'],
    ['Définir un déroutement.', 'Événement synchrone provoqué par l\'instruction en cours (division par zéro, instruction illégale, appel système).'],
    ['Différence interruption et déroutement ?', 'L\'interruption est externe et asynchrone ; le déroutement est interne, synchrone et reproductible.'],
    ['Définir un signal.', 'Interruption logicielle envoyée à un processus pour lui notifier un événement.'],
    ['Qu\'est-ce qu\'un point interruptible ?', 'Instant (fin d\'instruction) où le processeur peut prendre en compte une interruption.'],
    ['Conditions de prise en compte d\'une interruption ?', 'Interruption non masquée, priorité suffisante, processeur en point interruptible.'],
    ['Étapes d\'une interruption ?', 'Fin d\'instruction, sauvegarde du contexte, routine d\'interruption, restauration, reprise.'],
    ['Que fait SIGKILL ?', 'Tue le processus immédiatement ; il ne peut être ni ignoré ni intercepté (signal 9).'],
    ['Que signifie SIGILL ?', 'Le processus a exécuté une instruction illégale (signal 4).'],
    ['Que fait kill -9 17002 ?', 'Envoie SIGKILL au processus 17002, qui est tué.'],
    ['Qu\'est-ce qu\'un dump core ?', 'L\'image mémoire d\'un processus au moment de son plantage, utilisée pour le débogage.'],
    ['Que liste ps -aux ?', 'Tous les processus de tous les utilisateurs : USER, PID, %CPU, %MEM, VSZ, RSS, TTY, STAT, START, TIME, COMMAND.'],
    ['Qu\'est-ce qu\'un pipe ?', 'Un canal unidirectionnel de communication entre processus.'],
    ['Qu\'est-ce qu\'une socket ?', 'L\'extrémité d\'un canal de communication bidirectionnel entre processus, local ou réseau.'],
    ['Rôle de socket() et bind() ?', 'socket() crée la socket ; bind() l\'associe à une adresse IP et un port.'],
    ['Deux domaines de socket ?', 'AF_INET (Internet) et AF_UNIX (local).'],
    ['Étapes d\'un client TCP ?', 'socket, connect, send/recv, close.'],
    ['Étapes d\'un serveur TCP ?', 'socket, bind, listen, accept, recv/send, close.'],
    ['Que signifie « tout est fichier » ?', 'Ressources, périphériques et canaux sont manipulés avec les mêmes opérations que les fichiers.'],
    ['Où sont stockés les mots de passe Linux ?', 'Dans /etc/shadow, sous forme hachée.'],
    ['Que vaut rwxr-x--- en octal ?', '750.'],
    ['Commande pour retirer l\'exécution à tous ?', 'chmod a-x fichier.'],
    ['Commande pour créer un lien symbolique ?', 'ln -s cible nom_du_lien.'],
    ['Qu\'est-ce qu\'un thread ?', 'Un fil d\'exécution qui partage la mémoire de son processus.'],
    ['Bibliothèque des threads POSIX sous Linux ?', 'NPTL (pthread).'],
  ],
  qcm: [
    { q: 'Quel signal ne peut pas être intercepté ?', o: ['SIGTERM', 'SIGINT', 'SIGKILL', 'SIGCHLD'], a: 2, e: 'SIGKILL (9) et SIGSTOP.' },
    { q: 'Une division par zéro provoque :', o: ['une interruption matérielle', 'un déroutement', 'un signal SIGCHLD', 'un appel bind'], a: 1, e: 'Événement interne et synchrone.' },
    { q: 'La colonne RSS de ps indique :', o: ['la mémoire virtuelle', 'la mémoire physique occupée', 'le temps CPU', 'le terminal'], a: 1, e: 'VSZ = virtuelle, RSS = résidente.' },
    { q: 'Domaine de socket pour communiquer sur la même machine :', o: ['AF_INET', 'AF_UNIX', 'AF_INET6', 'AF_PACKET'], a: 1, e: '' },
    { q: 'Quelle fonction associe une socket à un port ?', o: ['socket()', 'bind()', 'listen()', 'connect()'], a: 1, e: '' },
    { q: 'Le client TCP établit la connexion avec :', o: ['accept()', 'bind()', 'connect()', 'listen()'], a: 2, e: 'accept() est côté serveur.' },
    { q: 'chmod 640 donne :', o: ['rw-r-----', 'rwxr-----', 'rw-rw----', 'r--r-----'], a: 0, e: '6 = rw, 4 = r, 0 = rien.' },
    { q: 'Un pipe anonyme est :', o: ['bidirectionnel', 'unidirectionnel', 'réseau', 'persistant sur disque'], a: 1, e: 'Deux pipes pour du bidirectionnel.' },
    { q: 'Les threads d\'un même processus partagent :', o: ['la pile', 'les registres', 'l\'espace mémoire', 'le compteur ordinal'], a: 2, e: 'Pile et registres sont propres à chaque thread.' },
    { q: 'Un dump core sert surtout à :', o: ['accélérer le programme', 'déboguer après un plantage', 'sauvegarder les données', 'tuer le processus'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Définir déroutement, puis donner l\'analogie et les différences entre une interruption et un déroutement. (2 pts)',
      pts: 2,
      model: `Un **déroutement** est un événement interne et synchrone provoqué par l'instruction en cours (division par zéro, instruction illégale, appel système).
**Analogie** : dans les deux cas, le programme est suspendu, le contexte sauvegardé, une routine de traitement exécutée via un vecteur, puis le programme reprend (ou est arrêté).
**Différences** : l'interruption est externe (périphérique), asynchrone et indépendante du programme ; le déroutement est interne, synchrone, et se reproduit si l'on rejoue la même instruction.`,
      keys: ['Définition', 'Points communs', 'Externe/interne', 'Asynchrone/synchrone'],
    },
    {
      q: 'Expliquer comment un processus client accède au serveur de fichiers sur le port 21 en TCP.',
      pts: 1,
      model: `1. Le client crée une socket TCP : \`socket(AF_INET, SOCK_STREAM, 0)\`.
2. Il remplit une structure \`sockaddr_in\` avec l'IP du serveur et le port 21 (\`htons(21)\`).
3. Il appelle \`connect()\` : la poignée de main TCP (SYN, SYN-ACK, ACK) établit la connexion avec le serveur qui attendait dans \`accept()\`.
4. Il échange avec \`send()\` / \`recv()\` puis ferme avec \`close()\`.`,
      keys: ['socket SOCK_STREAM', 'Adresse + port 21', 'connect', 'send/recv/close'],
    },
  ],
  pairs: [
    ['SIGKILL', 'Signal 9, non interceptable'],
    ['SIGILL', 'Instruction illégale'],
    ['Déroutement', 'Synchrone, interne'],
    ['Interruption', 'Asynchrone, matérielle'],
    ['bind()', 'Associe IP et port'],
    ['AF_UNIX', 'Socket locale'],
    ['Dump core', 'Image mémoire au plantage'],
    ['/etc/shadow', 'Mots de passe hachés'],
  ],
  order: [
    { title: 'Déroulement d\'une interruption', items: ['Fin de l\'instruction en cours', 'Sauvegarde du contexte', 'Identification de la source', 'Exécution de la routine', 'Restauration du contexte', 'Reprise du programme'] },
    { title: 'Serveur TCP', items: ['socket()', 'bind()', 'listen()', 'accept()', 'recv() / send()', 'close()'] },
  ],
  tf: [
    { s: 'Un déroutement peut se produire n\'importe quand, indépendamment du programme.', v: false, why: 'C\'est l\'interruption ; le déroutement est provoqué par l\'instruction.' },
    { s: 'SIGTERM peut être intercepté par le processus.', v: true, why: 'Il permet un arrêt propre.' },
    { s: 'Un thread a sa propre pile.', v: true, why: 'Pile et registres sont propres à chaque thread.' },
    { s: 'chown peut être utilisé librement par n\'importe quel utilisateur.', v: false, why: 'Il faut être root.' },
    { s: 'Sous Linux, un disque est accessible comme un fichier dans /dev.', v: true, why: 'Tout est fichier.' },
  ],
}
export default s
