import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-interblocage',
      title: 'L\'interblocage',
      intro: 'Quand des processus s\'attendent les uns les autres pour toujours.',
      sections: [
        {
          h: 'Définition et conditions',
          body: `Un ==interblocage== (deadlock) est une situation où chaque processus d'un groupe attend une ressource tenue par un autre processus du groupe : aucun n'avance.
Les ==quatre conditions de Coffman== doivent être réunies en même temps :
1. **Exclusion mutuelle** : une ressource n'est utilisée que par un processus à la fois.
2. **Détention et attente** : un processus garde ses ressources en attendant les autres.
3. **Pas de réquisition** : on ne peut pas retirer une ressource à un processus.
4. **Attente circulaire** : P1 attend P2, qui attend P1.
Il suffit de casser ==une seule== condition pour éviter l'interblocage.`,
        },
        {
          h: 'Les quatre stratégies',
          body: `- ==Ignorer== (politique de l'autruche) : Linux et Windows le font pour la plupart des ressources.
- ==Prévenir== : interdire une condition, par exemple demander les ressources ==toujours dans le même ordre== (supprime l'attente circulaire).
- ==Éviter== : vérifier avant chaque allocation que l'état reste ==sûr== : c'est l'**algorithme du banquier** (Dijkstra).
- ==Détecter et guérir== : chercher un cycle dans le graphe d'allocation, puis tuer un processus ou lui reprendre une ressource.`,
        },
        {
          h: 'L\'algorithme du banquier',
          body: `On connaît pour chaque processus : ce qu'il ==détient== (Allocation), ce qu'il peut demander au ==maximum== (Max), et ce qui est ==disponible==.
**Besoin = Max − Allocation.**
1. Chercher un processus dont le Besoin ≤ Disponible.
2. Le faire finir : Disponible = Disponible + son Allocation.
3. Recommencer. Si tous finissent, l'état est ==sûr== et la suite trouvée est une ==séquence sûre==.`,
        },
      ],
      keys: ['4 conditions : exclusion, détention-attente, pas de réquisition, attente circulaire', 'Prévenir, éviter, détecter, ignorer', 'Banquier : Besoin = Max − Allocation', 'Même ordre de demande = pas d\'attente circulaire'],
      kind: 'base',
    },
    {
      id: 'b-fichiers',
      title: 'Système de fichiers et mémoire virtuelle',
      intro: 'Comment l\'OS range les fichiers et étend la mémoire.',
      sections: [
        {
          h: 'Le système de fichiers',
          body: `Un ==système de fichiers== organise les données sur le disque : ext4 (Linux), NTFS (Windows), FAT32 (clés USB).
Sous Linux, chaque fichier a un ==inode== qui contient ses métadonnées : taille, propriétaire, droits, dates et adresses des blocs. ==Le nom n'est pas dans l'inode== : il est dans le répertoire.
- **Lien physique** (\`ln a b\`) : un deuxième nom pour le même inode.
- **Lien symbolique** (\`ln -s a b\`) : un petit fichier qui contient un chemin ; il casse si la cible disparaît.
Méthodes d'allocation : ==contiguë== (rapide, mais fragmentation), ==chaînée== (FAT), ==indexée== (inode).`,
        },
        {
          h: 'Segmentation et mémoire virtuelle',
          body: `- **Pagination** : la mémoire est découpée en blocs de ==taille fixe== (pages / cadres). Pas de fragmentation externe.
- ==Segmentation== : découpage en blocs de ==taille variable== qui suivent la logique du programme (code, données, pile). Adresse = (segment, déplacement).
- ==Mémoire virtuelle== : on garde sur le disque (swap) les pages peu utilisées ; un ==défaut de page== se produit quand une page demandée n'est pas en RAM.
- Algorithmes de remplacement : ==FIFO==, ==LRU== (la moins récemment utilisée), ==Optimal== (celle qui servira le plus tard, impossible en pratique, sert de référence).
- **Écroulement** (thrashing) : le système passe son temps à échanger des pages.`,
        },
      ],
      keys: ['L\'inode contient tout sauf le nom', 'Lien physique = même inode ; symbolique = chemin', 'Pagination fixe, segmentation variable', 'Défaut de page ; FIFO, LRU, Optimal', 'Thrashing'],
      kind: 'base',
    },
  ],
  flash: [
    ['Qu\'est-ce qu\'un interblocage ?', 'Des processus qui s\'attendent mutuellement pour des ressources : aucun n\'avance.'],
    ['Les quatre conditions de Coffman ?', 'Exclusion mutuelle, détention et attente, pas de réquisition, attente circulaire.'],
    ['Comment empêcher l\'attente circulaire ?', 'Demander les ressources toujours dans le même ordre.'],
    ['Que fait l\'algorithme du banquier ?', 'Il n\'accorde une ressource que si l\'état reste sûr (évitement).'],
    ['Formule du besoin dans le banquier ?', 'Besoin = Max − Allocation.'],
    ['Que contient un inode ?', 'Les métadonnées du fichier (taille, droits, propriétaire, dates, blocs), pas son nom.'],
    ['Différence lien physique / symbolique ?', 'Physique : même inode. Symbolique : fichier contenant un chemin, cassé si la cible disparaît.'],
    ['Différence pagination / segmentation ?', 'Pagination : blocs de taille fixe. Segmentation : blocs de taille variable selon la logique du programme.'],
    ['Qu\'est-ce qu\'un défaut de page ?', 'L\'accès à une page qui n\'est pas en mémoire centrale : l\'OS doit la charger depuis le disque.'],
    ['Qu\'est-ce que le thrashing ?', 'L\'écroulement : le système passe son temps à échanger des pages.'],
  ],
  qcm: [
    { q: 'Linux face à la plupart des interblocages :', o: ['les prévient', 'les évite', 'les ignore', 'les détecte toujours'], a: 2, e: 'Politique de l\'autruche.' },
    { q: 'L\'algorithme du banquier est une méthode :', o: ['de prévention', 'd\'évitement', 'de détection', 'd\'ordonnancement'], a: 1, e: '' },
    { q: 'Le nom d\'un fichier Linux est stocké :', o: ['dans l\'inode', 'dans le répertoire', 'dans le superbloc', 'dans le MBR'], a: 1, e: '' },
    { q: 'L\'algorithme de remplacement qui sert de référence théorique :', o: ['FIFO', 'LRU', 'Optimal', 'Round Robin'], a: 2, e: '' },
    { q: 'Le système de fichiers natif de Windows :', o: ['ext4', 'NTFS', 'XFS', 'HFS+'], a: 1, e: '' },
  ],
  tf: [
    { s: 'Casser une seule condition de Coffman suffit à éviter l\'interblocage.', v: true, why: 'Les quatre sont nécessaires en même temps.' },
    { s: 'La pagination provoque de la fragmentation externe.', v: false, why: 'Les pages ont toutes la même taille.' },
  ],
  pairs: [['Banquier', 'Évitement'], ['LRU', 'Moins récemment utilisée'], ['inode', 'Métadonnées'], ['ln -s', 'Lien symbolique']],
}
export default b
