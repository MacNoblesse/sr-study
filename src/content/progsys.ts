import type { Subject } from '../types'

const s: Subject = {
  id: 'progsys',
  title: 'Programmation système',
  short: 'Prog. système',
  semester: 'S5',
  ue: 'Système d\'exploitation',
  tags: ['fork', 'Ordonnancement', 'Pagination', 'Bash', 'cron'],
  format: '2 h (rattrapage 1 h) · cours + scripts bash + ordonnancement + pagination + programme C. QCM −0,5 au rattrapage.',
  patterns: [
    { src: 'Juin 2021 · examen SR3A/B', what: 'Ordonnancement d\'une table de processus : FIFO, SJF non préemptif, Round Robin Q = 3 ; temps de réponse et d\'attente moyens.' },
    { src: 'Juin 2021', what: 'Pagination : pages de 256 mots, table des pages, taille de l\'espace d\'adressage, traduction d\'adresses virtuelles (240, 546, 1578, 2072), adresse binaire.' },
    { src: 'Juin 2021 · rattrapage', what: 'Programme C avec fork : créer n processus, stocker les PID dans un vecteur, éviter les zombies avec wait, compter les processus pour n = 5.' },
    { src: 'Juin 2021 · examen SR3A/B', what: 'Scripts bash : créer n répertoires /shared/rep1…repn avec confirmation, créer n comptes etudiant1…n avec while, sauvegarde cron lundi et vendredi 23 h.' },
    { src: 'Examen SR3A/B', what: 'Cours : ordonnanceurs long/moyen/court terme, getpid/getppid/fork/exit, PCB, section critique (prologue/épilogue), pagination.' },
  ],
  chapters: [
    {
      id: 'processus',
      title: 'Processus et primitives',
      intro: 'Créer, identifier et terminer des processus sous Unix.',
      sections: [
        {
          h: 'Le processus et son PCB',
          body: `Un **processus** est un programme en cours d'exécution. Le système garde pour chacun un **bloc de contrôle de processus (PCB)** qui contient notamment :
- le ==PID== (et le PPID du père),
- l'==état== (prêt, élu, bloqué…),
- le ==compteur ordinal== et les registres,
- la ==priorité== et les infos d'ordonnancement,
- les infos mémoire (table des pages) et la liste des fichiers ouverts.
[[schema:process-states]]`,
        },
        {
          h: 'Les primitives',
          body: `| Primitive | Rôle |
|---|---|
| \`getpid()\` | renvoie le PID du processus appelant |
| \`getppid()\` | renvoie le PID du père |
| \`fork()\` | crée un fils, copie du père. Renvoie ==0 dans le fils==, ==le PID du fils dans le père==, −1 en cas d'erreur |
| \`exit(n)\` | termine le processus avec le code n |
| \`wait(&st)\` | le père attend la fin d'un fils (évite les ==zombies==) |
| \`exec…()\` | remplace le code du processus par un autre programme |
Un **zombie** est un fils terminé dont le père n'a pas encore lu le code de retour. Un **orphelin** est un fils dont le père est mort : il est adopté par init (PID 1).`,
        },
        {
          h: 'Programme type : n fils',
          body: `\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
    int n = 5; pid_t fils[5];
    for (int i = 0; i < n; i++) {
        pid_t p = fork();
        if (p == 0) {                 /* dans le fils */
            printf("Fils %d : PID %d\\n", i + 1, getpid());
            exit(0);                  /* le fils sort : il ne crée pas de petits-fils */
        }
        fils[i] = p;                  /* le père mémorise le PID */
    }
    for (int i = 0; i < n; i++) wait(NULL);  /* pas de zombies */
    return 0;
}
\`\`\`
Avec \`exit\` dans le fils : ==n fils== (5 pour n = 5). Si le fils **ne sort pas** et que la boucle continue, chaque processus refait fork : on obtient ==2ⁿ − 1 processus créés== (31 pour n = 5).
Attention : le vecteur \`fils[]\` n'est rempli que dans le père ; un fils (ex. fils 2) n'en voit qu'une copie partielle, il faudrait un tube ou une mémoire partagée pour le lui transmettre.
[[schema:fork-tree]]`,
        },
      ],
      keys: ['fork : 0 au fils, PID du fils au père', 'wait évite les zombies', 'PCB : PID, état, compteur ordinal, priorité, mémoire, fichiers', 'fork en boucle sans exit → 2ⁿ − 1 créés'],
    },
    {
      id: 'ordo',
      title: 'Ordonnancement',
      intro: 'Choisir quel processus prend le processeur, et calculer les temps.',
      sections: [
        {
          h: 'Les trois ordonnanceurs',
          body: `- **Long terme** (admission) : choisit quels travaux entrent en mémoire, contrôle le degré de multiprogrammation. Peu fréquent.
- **Moyen terme** : ==suspend / réactive== des processus en les envoyant sur le disque (swapping).
- **Court terme** (dispatcher) : choisit ==le prochain processus prêt à recevoir le CPU==, très fréquent (millisecondes).
**Préempter** un processus = ==suspendre son exécution au profit d'un autre==. Ordonnanceur préemptif : Round Robin, priorités préemptives, SRTF. Linux utilise CFS (préemptif).`,
        },
        {
          h: 'Les algorithmes',
          body: `- **FIFO / FCFS** : premier arrivé, premier servi. Non préemptif.
- **SJF** : le plus court travail d'abord parmi ceux arrivés. Non préemptif (la version préemptive est SRTF).
- **Round Robin (RR)** : chacun reçoit un **quantum Q** ; à la fin du quantum, il repasse en fin de file.
- **Priorités** : le plus prioritaire d'abord (préemptif ou non).
Formules :
==Temps de réponse (rotation) = date de fin − date d'arrivée==
==Temps d'attente = temps de réponse − temps d'exécution==
Puis les moyennes : somme ÷ nombre de processus.`,
        },
        {
          h: 'Exemple corrigé (examen)',
          body: `P1 (0 ; 5), P2 (2 ; 4), P3 (3 ; 6), P4 (4 ; 3), P5 (7 ; 2) — (arrivée ; exécution).
**SJF non préemptif** : P1 de 0 à 5. À t = 5 sont prêts P2(4), P3(6), P4(3) → P4 de 5 à 8. À 8 : P2(4), P3(6), P5(2) → P5 de 8 à 10, puis P2 de 10 à 14, P3 de 14 à 20.
| | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| Fin | 5 | 14 | 20 | 8 | 10 |
| Réponse | 5 | 12 | 17 | 4 | 3 |
| Attente | 0 | 8 | 11 | 1 | 1 |
Moyennes : réponse = 41/5 = **8,2** ; attente = 21/5 = **4,2**.
Pour RR, on simule la file : un processus qui arrive pendant un quantum entre dans la file ==avant== celui qui vient d'épuiser son quantum (convention la plus courante ; l'indiquer sur la copie).`,
        },
      ],
      keys: ['Long terme : admission ; moyen terme : swapping ; court terme : choix du CPU', 'Réponse = fin − arrivée', 'Attente = réponse − exécution', 'Préempter = suspendre au profit d\'un autre'],
    },
    {
      id: 'memoire',
      title: 'Mémoire et pagination',
      intro: 'Traduire une adresse virtuelle en adresse physique.',
      sections: [
        {
          h: 'Principe',
          body: `La mémoire virtuelle est découpée en **pages** de taille fixe, la mémoire physique en **cadres** de même taille. La ==table des pages== (une par processus, stockée en mémoire et lue par la **MMU**) donne pour chaque page son cadre et un bit de **présence**.
Adresse virtuelle = (n° de page p, déplacement d) avec ==p = adresse ÷ taille page== et ==d = adresse mod taille page==.
Adresse physique = ==cadre × taille page + d==.
Si le bit de présence vaut 0 → **défaut de page** : le SE charge la page depuis le disque. Si p dépasse la table → **erreur d'adressage**.
[[schema:paging]]`,
        },
        {
          h: 'Exercice type (pages de 256 mots, 8 pages)',
          body: `Table : page 0→cadre 011 (3) ✓, 1→001 ✗, 2→000 (0) ✓, 3→010 ✗, 4→100 ✗, 5→111 ✗, 6→101 (5) ✓, 7→110 ✗.
- Espace d'adressage de P1 : 8 pages × 256 = ==2048 mots==.
- Mémoire physique : cadres sur 3 bits → 8 cadres × 256 = ==2048 mots==.
- **240** : p = 0, d = 240 → cadre 3 → 3 × 256 + 240 = **1008**.
- **546** : p = 2, d = 34 → cadre 0 → **34**.
- **1578** : p = 6, d = 42 → cadre 5 → 1280 + 42 = **1322**.
- **2072** : p = 8 > 7 → ==erreur d'adressage== (hors de l'espace).
- **770** : p = 3, présence = non → ==défaut de page==.
- Adresse 16 bits \`0000 0000 0000 0111\` : 4 bits de page = 0, déplacement = 7 → cadre de la page 0 = 3 = \`0011\` → adresse physique \`0011 0000 0000 0111\`.`,
        },
        {
          h: 'Swap et LRU',
          body: `- **Swapping** : déplacer des données de la mémoire vers le fichier/la partition d'échange sur le disque.
- **Espace de swap** : stocke momentanément les processus (ou pages) qui ==ne tiennent pas en mémoire centrale==.
- **LRU** (Least Recently Used) : remplace la page dont la ==dernière utilisation est la plus ancienne==.
- Une même adresse virtuelle dans deux processus est traduite par ==deux tables différentes== et n'a pas toujours la même adresse physique (sauf mémoire partagée).`,
        },
      ],
      keys: ['p = adresse div taille ; d = adresse mod taille', 'Physique = cadre × taille + d', 'Présence 0 → défaut de page ; page hors table → erreur', 'Table des pages : une par processus, lue par la MMU'],
    },
    {
      id: 'sync',
      title: 'Section critique et synchronisation',
      intro: 'Partager une ressource sans conflit.',
      sections: [
        {
          h: 'Section critique',
          body: `La **section critique** est la partie du code qui accède à une ressource partagée (variable, fichier). Un seul processus à la fois doit y être.
Le **prologue** (entrée) et l'**épilogue** (sortie) doivent respecter :
1. ==Exclusion mutuelle== : au plus un processus en section critique.
2. ==Progression== : un processus hors section critique ne bloque pas les autres.
3. ==Attente bornée== : pas de famine, chacun finit par entrer.
4. Aucune hypothèse sur la vitesse ou le nombre de processeurs.
Outils : sémaphores (P/V, \`sem_wait\` / \`sem_post\`), mutex, moniteurs.`,
        },
      ],
      keys: ['Exclusion mutuelle, progression, attente bornée, pas d\'hypothèse de vitesse', 'Sémaphores P (wait) et V (post)'],
    },
    {
      id: 'bash',
      title: 'Scripts bash et cron',
      intro: 'Les trois scripts qui reviennent à l\'examen.',
      sections: [
        {
          h: 'Créer n répertoires avec confirmation',
          body: `\`\`\`bash
#!/bin/bash
# gestion_rep.sh : crée n répertoires vides dans /shared/
read -p "Nombre de répertoires : " n
mkdir -p /shared
for ((i=1; i<=n; i++)); do
  if [ -d "/shared/rep$i" ]; then
    echo "rep$i existe déjà"
  else
    mkdir "/shared/rep$i"
  fi
  if [ $i -eq 10 ] && [ $n -gt 10 ]; then
    read -p "10 répertoires créés. Continuer ? (oui/non) " rep
    [ "$rep" = "non" ] && { echo "Arrêt."; exit 0; }
  fi
done
\`\`\``,
        },
        {
          h: 'Créer n comptes avec while',
          body: `\`\`\`bash
#!/bin/bash
read -p "Nombre de comptes : " n
i=1
while [ $i -le $n ]; do
  if ! id "etudiant$i" &>/dev/null; then
    useradd -m "etudiant$i"
    echo "etudiant$i:password$i#&" | chpasswd
  fi
  i=$((i+1))
done
\`\`\``,
        },
        {
          h: 'Sauvegarde automatique avec cron',
          body: `\`\`\`bash
usermod -aG mysql Resbackup            # donne l'accès au fichier de la BD
# /usr/local/bin/backup_db.sh
tar -czf /backup/db_$(date +%F).tar.gz /var/lib/db
# crontab -e (utilisateur Resbackup)
0 23 * * 1,5 /usr/local/bin/backup_db.sh
\`\`\`
Champs cron : ==minute heure jour-du-mois mois jour-de-semaine== (1 = lundi, 5 = vendredi).`,
        },
      ],
      keys: ['[ -d chemin ] teste un répertoire', 'chpasswd pour fixer un mot de passe en script', 'cron : min heure jour mois jsem → 0 23 * * 1,5'],
    },
  ],
  flash: [
    ['Que renvoie fork() dans le fils ? dans le père ?', '0 dans le fils, le PID du fils dans le père (−1 si erreur).'],
    ['Rôle de getpid() et getppid() ?', 'getpid : PID du processus courant. getppid : PID de son père.'],
    ['Qu\'est-ce qu\'un processus zombie ?', 'Un fils terminé dont le père n\'a pas encore récupéré le code de retour avec wait.'],
    ['Comment éviter les zombies ?', 'Le père appelle wait() ou waitpid() pour chaque fils.'],
    ['Qu\'est-ce qu\'un PCB ?', 'Bloc de contrôle de processus : structure du noyau décrivant un processus.'],
    ['Quatre informations d\'un PCB ?', 'PID, état, compteur ordinal / registres, priorité, infos mémoire, fichiers ouverts.'],
    ['Différence ordonnanceur long, moyen, court terme ?', 'Long : admission en mémoire. Moyen : suspension/swap. Court : choix du processus qui reçoit le CPU.'],
    ['Que signifie préempter un processus ?', 'Suspendre son exécution au profit d\'un autre processus.'],
    ['Formule du temps de réponse ?', 'Date de fin − date d\'arrivée.'],
    ['Formule du temps d\'attente ?', 'Temps de réponse − temps d\'exécution.'],
    ['Principe du Round Robin ?', 'Chaque processus reçoit un quantum, puis repasse en fin de file s\'il n\'a pas fini.'],
    ['SJF est-il préemptif ?', 'Non (sa version préemptive est SRTF).'],
    ['Qu\'est-ce qu\'une section critique ?', 'Partie du code qui accède à une ressource partagée, à exécuter par un seul processus à la fois.'],
    ['Règles d\'une section critique ?', 'Exclusion mutuelle, progression, attente bornée, aucune hypothèse de vitesse.'],
    ['En quoi consiste la pagination ?', 'Découper la mémoire virtuelle en pages et la physique en cadres de même taille, reliés par une table des pages.'],
    ['Calcul de la page et du déplacement ?', 'Page = adresse div taille de page ; déplacement = adresse mod taille de page.'],
    ['Que se passe-t-il si le bit de présence vaut 0 ?', 'Un défaut de page : le système charge la page depuis le disque.'],
    ['Qui lit la table des pages ?', 'La MMU (unité de gestion mémoire).'],
    ['Sur quoi s\'appuie LRU ?', 'Sur le dernier moment d\'utilisation de chaque page.'],
    ['À quoi sert l\'espace de swap ?', 'À stocker momentanément ce qui ne tient pas en mémoire centrale.'],
    ['Transition déclenchée par l\'arrivée d\'un caractère attendu ?', 'Bloqué → prêt.'],
    ['Expression cron pour lundi et vendredi à 23 h ?', '0 23 * * 1,5.'],
    ['Comment tester l\'existence d\'un répertoire en bash ?', '[ -d "chemin" ].'],
    ['Combien de processus créés par fork() en boucle n fois sans exit ?', '2ⁿ − 1 (31 pour n = 5).'],
    ['À quoi sert un système de fichiers ?', 'À stocker et organiser les informations sur les mémoires secondaires.'],
  ],
  qcm: [
    { q: 'À quoi sert un système de fichiers ?', o: ['Organiser la mémoire cache', 'Organiser la mémoire vive', 'Stocker et organiser les informations sur les mémoires secondaires', 'Organiser la mémoire de travail'], a: 2, e: 'Disques, SSD, clés…' },
    { q: 'Un système monotâche :', o: ['N\'utilise pas de SE', 'A pour seule tâche le SE', 'Contient en mémoire la tâche en cours d\'exécution', 'Reconnaît le swapper'], a: 2, e: 'Une seule tâche à la fois.' },
    { q: 'When a computer is "swapping", it is:', o: ['moving data from the hard drive to the floppy', 'moving data between registers', 'moving data from memory to the swap file', 'none'], a: 2, e: 'Mémoire → zone d\'échange.' },
    { q: 'Transition déclenchée par l\'arrivée d\'un caractère saisi au clavier :', o: ['prêt → actif', 'endormi → terminé', 'actif → bloqué', 'bloqué → prêt', 'actif → préempté'], a: 3, e: 'L\'E/S attendue est terminée.' },
    { q: 'Préempter un processus signifie :', o: ['Le geler indéfiniment', 'Le transférer en swap', 'Suspendre son exécution au profit d\'un autre', 'L\'arrêter définitivement'], a: 2, e: 'Il reprendra plus tard.' },
    { q: 'L\'espace de swap sert à :', o: ['Améliorer l\'OS', 'Stocker momentanément des processus qui ne tiennent pas en mémoire', 'Empêcher la saturation', 'Stocker les processus préemptés'], a: 1, e: 'Extension de la mémoire sur disque.' },
    { q: 'Rôle de l\'ordonnanceur (scheduler) :', o: ['La mémoire virtuelle', 'Les E/S', 'Ordonnancer les processus selon des critères', 'Les interruptions'], a: 2, e: '' },
    { q: 'L\'algorithme LRU s\'appuie sur :', o: ['Le temps CPU consommé', 'Le dernier moment d\'utilisation', 'Le nombre d\'utilisations', 'Le nombre de processus'], a: 1, e: 'Least Recently Used.' },
    { q: 'La même adresse virtuelle utilisée par deux processus (plusieurs choix) :', o: ['peut avoir la même traduction physique', 'est traduite par la même table', 'n\'existe pas', 'est traduite par deux tables différentes', 'n\'a pas toujours la même traduction'], a: [0, 3, 4], e: 'Deux tables ; même cadre seulement si mémoire partagée.' },
    { q: 'Une table des pages (plusieurs choix) :', o: ['décrit tous les processus', 'décrit un seul processus', 'est stockée en mémoire', 'est stockée dans la MMU', 'est lue par la MMU'], a: [1, 2, 4], e: 'Une par processus, en mémoire, la MMU la lit (via le TLB).' },
    { q: 'fork() renvoie dans le processus fils :', o: ['le PID du père', '0', '−1', 'le PID du fils'], a: 1, e: '' },
    { q: 'Pages de 256 mots : adresse virtuelle 546 → page et déplacement ?', o: ['p = 2, d = 34', 'p = 2, d = 46', 'p = 5, d = 46', 'p = 1, d = 290'], a: 0, e: '546 = 2 × 256 + 34.' },
    { q: 'Champ cron pour « tous les vendredis à 23 h 00 » :', o: ['23 0 * * 5', '0 23 * * 5', '0 23 5 * *', '* 23 * * 5'], a: 1, e: 'minute heure jour mois jour-semaine.' },
  ],
  open: [
    {
      q: 'Processus P1 (0 ; 5), P2 (2 ; 4), P3 (3 ; 6), P4 (4 ; 3), P5 (7 ; 2). Diagramme SJF non préemptif et temps moyens.',
      pts: 4,
      model: `Diagramme : P1 [0-5] → P4 [5-8] → P5 [8-10] → P2 [10-14] → P3 [14-20].
| | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| Réponse (fin − arrivée) | 5 | 12 | 17 | 4 | 3 |
| Attente (réponse − exéc.) | 0 | 8 | 11 | 1 | 1 |
Temps de réponse moyen = 41 / 5 = **8,2** ; temps d'attente moyen = 21 / 5 = **4,2**.`,
      keys: ['Ordre correct', 'Formules', 'Tableau', 'Moyennes'],
    },
    {
      q: 'Écrire un programme C qui crée n processus ; chaque fils affiche son PID et sort ; le père attend la mort de tous ses fils. Combien de processus pour n = 5 ?',
      pts: 4,
      model: `\`\`\`c
for (int i = 0; i < n; i++) {
    pid_t p = fork();
    if (p == -1) { perror("fork"); exit(1); }
    if (p == 0) { printf("PID %d\\n", getpid()); exit(0); }
}
while (wait(NULL) > 0);
\`\`\`
Comme chaque fils fait exit, seul le père crée : **5 fils** (6 processus en tout avec le père). Graphe : un père relié directement à 5 fils.`,
      keys: ['fork dans une boucle', 'Test p == 0 + exit', 'wait pour les zombies', '5 fils'],
    },
    {
      q: 'Définir le bloc de contrôle de processus et citer 4 informations qu\'il contient.',
      pts: 2,
      model: `Le PCB est la structure de données du noyau qui représente un processus et permet de le suspendre puis de le reprendre.
Il contient : le PID (et PPID), l'état, le compteur ordinal et les registres, la priorité, les informations mémoire (table des pages), les fichiers ouverts.`,
      keys: ['Définition', '4 informations'],
    },
  ],
  pairs: [
    ['fork()', 'Crée un processus fils'],
    ['wait()', 'Attend la fin d\'un fils'],
    ['getppid()', 'PID du père'],
    ['exec()', 'Remplace le programme'],
    ['MMU', 'Traduit les adresses'],
    ['LRU', 'Dernière utilisation'],
    ['Round Robin', 'Quantum de temps'],
    ['Zombie', 'Fils terminé non attendu'],
  ],
  order: [
    { title: 'Cycle de vie d\'un processus', items: ['Nouveau', 'Prêt', 'Élu', 'Bloqué', 'Prêt', 'Terminé'] },
    { title: 'Traduire une adresse paginée', items: ['Diviser par la taille de page', 'Lire la table des pages', 'Vérifier le bit de présence', 'Cadre × taille + déplacement'] },
  ],
  tf: [
    { s: 'Après fork(), père et fils partagent les mêmes variables en mémoire.', v: false, why: 'Le fils reçoit une copie (copy-on-write).' },
    { s: 'SJF minimise le temps d\'attente moyen.', v: true, why: 'Il est optimal sur ce critère (non préemptif).' },
    { s: 'Un orphelin est adopté par le processus init.', v: true, why: 'PID 1 (ou systemd).' },
    { s: 'La table des pages est commune à tous les processus.', v: false, why: 'Une table par processus.' },
    { s: 'Un défaut de page signifie que le programme est bogué.', v: false, why: 'C\'est normal : la page est sur le disque.' },
  ],
  calc: ['paging', 'sched'],
}
export default s
