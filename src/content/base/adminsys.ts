import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-comptes',
      title: 'Comptes, groupes, partages et GPO',
      intro: 'Gérer qui a accès à quoi dans un domaine Windows.',
      sections: [
        {
          h: 'Utilisateurs et groupes',
          body: `Dans Active Directory, on range les objets dans des ==unités d'organisation (OU)== : on peut y appliquer des GPO et déléguer leur administration.
Types de groupes : ==sécurité== (donner des droits) ou **distribution** (listes de messagerie).
Étendues :
| Étendue | Contient | Usage |
|---|---|---|
| ==Domaine local== | utilisateurs et groupes de toute la forêt | recevoir les permissions sur une ressource |
| ==Global== | utilisateurs du même domaine | regrouper les personnes par fonction |
| ==Universel== | toute la forêt | forêts à plusieurs domaines |
Méthode ==AGDLP== : les comptes (**A**ccounts) vont dans des groupes **G**lobaux, qui vont dans des groupes de **D**omaine **L**ocal, qui reçoivent les **P**ermissions.`,
        },
        {
          h: 'Partages et permissions NTFS',
          body: `Deux niveaux de droits s'appliquent à un dossier partagé :
- **Permissions de partage** (réseau) : lecture, modification, contrôle total.
- ==Permissions NTFS== (disque) : lecture, écriture, modification, contrôle total…
Pour un accès par le réseau, c'est ==la plus restrictive des deux== qui s'applique. Un ==refus explicite== l'emporte toujours sur une autorisation.`,
        },
        {
          h: 'Les stratégies de groupe (GPO)',
          body: `Une ==GPO== applique automatiquement des réglages à des utilisateurs ou des ordinateurs : mot de passe, fond d'écran, lecteurs réseau, installation de logiciels, blocage du panneau de configuration.
Ordre d'application ==LSDOU== : **L**ocale, **S**ite, **D**omaine, **O**U. La dernière appliquée l'emporte (l'OU gagne).
Outils : console \`gpmc.msc\`, forcer la mise à jour avec \`gpupdate /force\`, vérifier avec \`gpresult /r\`.`,
        },
      ],
      keys: ['OU = conteneur pour GPO et délégation', 'AGDLP', 'Partage + NTFS : la plus restrictive', 'Refus explicite > autorisation', 'GPO : ordre LSDOU ; gpupdate /force'],
      kind: 'base',
    },
    {
      id: 'b-stockage',
      title: 'Stockage : RAID et sauvegardes',
      intro: 'Ne jamais perdre les données d\'un serveur.',
      sections: [
        {
          h: 'Les niveaux de RAID',
          body: `| RAID | Principe | Disques min. | Capacité utile | Tolérance |
|---|---|---|---|---|
| ==0== | répartition (striping) | 2 | 100 % | ==aucune== |
| ==1== | miroir | 2 | 50 % | 1 disque |
| ==5== | répartition + parité | 3 | (n − 1) disques | 1 disque |
| 6 | double parité | 4 | (n − 2) disques | 2 disques |
| ==10== | miroirs répartis | 4 | 50 % | 1 par miroir |
Exemple : 4 disques de 2 To en RAID 5 donnent ==6 To utiles==.
Le RAID ==n'est pas une sauvegarde== : une suppression ou un virus touche tous les disques.`,
        },
        {
          h: 'Les types de sauvegarde',
          body: `- ==Complète== : tout. Restauration simple, mais longue et volumineuse.
- ==Incrémentale== : ce qui a changé ==depuis la dernière sauvegarde== (quelle qu'elle soit). Rapide, mais la restauration demande la complète + toutes les incrémentales.
- ==Différentielle== : ce qui a changé ==depuis la dernière complète==. Restauration : la complète + la dernière différentielle.
Règle ==3-2-1== : 3 copies, sur 2 supports différents, dont 1 hors site.
Outils : Sauvegarde Windows Server, \`rsync\`, \`tar\`, Veeam, Bacula.`,
        },
      ],
      keys: ['RAID 0 aucune tolérance ; 1 miroir ; 5 parité (n−1)', 'RAID ≠ sauvegarde', 'Incrémentale : depuis la dernière sauvegarde', 'Différentielle : depuis la dernière complète', 'Règle 3-2-1'],
      kind: 'base',
    },
  ],
  flash: [
    ['Que signifie AGDLP ?', 'Accounts → groupes Globaux → groupes de Domaine Local → Permissions.'],
    ['Rôle d\'une unité d\'organisation (OU) ?', 'Ranger les objets AD pour leur appliquer des GPO et déléguer l\'administration.'],
    ['Partage + NTFS : quelle permission s\'applique ?', 'La plus restrictive des deux.'],
    ['Ordre d\'application des GPO ?', 'LSDOU : locale, site, domaine, OU (l\'OU l\'emporte).'],
    ['Forcer l\'application des GPO ?', 'gpupdate /force'],
    ['RAID 0 tolère-t-il une panne ?', 'Non, aucune.'],
    ['Capacité utile de 3 disques de 1 To en RAID 5 ?', '2 To.'],
    ['Nombre minimal de disques pour un RAID 5 ?', '3.'],
    ['Différence incrémentale / différentielle ?', 'Incrémentale : depuis la dernière sauvegarde. Différentielle : depuis la dernière complète.'],
    ['La règle 3-2-1 ?', '3 copies, 2 supports différents, 1 copie hors site.'],
  ],
  qcm: [
    { q: 'Le RAID qui fait un miroir :', o: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6'], a: 1, e: '' },
    { q: 'Le groupe qui reçoit les permissions dans AGDLP :', o: ['global', 'universel', 'domaine local', 'distribution'], a: 2, e: '' },
    { q: 'Restaurer une sauvegarde différentielle demande :', o: ['la dernière différentielle seule', 'la complète + la dernière différentielle', 'la complète + toutes les différentielles', 'les incrémentales'], a: 1, e: '' },
    { q: 'Quelle GPO l\'emporte en cas de conflit ?', o: ['locale', 'site', 'domaine', 'OU'], a: 3, e: 'Elle est appliquée en dernier.' },
    { q: '4 disques de 2 To en RAID 10 donnent :', o: ['8 To', '6 To', '4 To', '2 To'], a: 2, e: 'La moitié est en miroir.' },
  ],
  tf: [
    { s: 'Un RAID 1 remplace une sauvegarde.', v: false, why: 'Une suppression est recopiée sur le miroir.' },
    { s: 'Un refus explicite l\'emporte sur une autorisation.', v: true, why: '' },
  ],
  pairs: [['RAID 0', 'Aucune tolérance'], ['RAID 1', 'Miroir'], ['RAID 5', 'Parité'], ['gpresult /r', 'GPO appliquées']],
}
export default b
