import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-conditions',
      title: 'Conditions de travail : durée, congés, salaire',
      intro: 'Ce que le Code du travail camerounais (loi de 1992) garantit au quotidien.',
      sections: [
        {
          h: 'La durée du travail',
          body: `- Durée légale : ==40 heures par semaine== dans les établissements non agricoles ; ==2 400 heures par an== dans les exploitations agricoles.
- Au-delà, ce sont des ==heures supplémentaires==, payées avec une majoration.
- ==Repos hebdomadaire== : au moins ==24 heures consécutives== par semaine, en principe le dimanche.
- Le **travail de nuit** et le travail des enfants sont encadrés : pas d'emploi d'un enfant de ==moins de 14 ans==.`,
        },
        {
          h: 'Les congés payés',
          body: `- Le travailleur acquiert ==1,5 jour ouvrable de congé par mois de service effectif==, soit ==18 jours ouvrables par an==.
- Ce droit augmente avec l'**ancienneté** et pour les mères de famille et les jeunes travailleurs.
- Pendant le congé, l'employeur verse une ==allocation de congé== au moins égale au salaire moyen.
- Le congé de maternité (14 semaines) est une suspension du contrat, pas un congé payé ordinaire.`,
        },
        {
          h: 'Le salaire',
          body: `Le **salaire** est la contrepartie du travail. Il est payé ==à intervalles réguliers== (au plus un mois pour les mensuels), en monnaie ayant cours légal, avec un ==bulletin de paie==.
- ==SMIG== (salaire minimum interprofessionnel garanti) : fixé par décret ; il est de 41 875 FCFA par mois depuis 2023 (vérifie le montant en vigueur).
- Principe : ==à travail égal, salaire égal==, sans distinction d'origine, de sexe, d'âge ou de religion.
- Le salaire est **en partie insaisissable** : on ne peut pas tout prélever pour une dette.
- Le bulletin mentionne le salaire de base, les primes, les heures supplémentaires et les retenues (CNPS, impôts).`,
        },
      ],
      keys: ['40 h/semaine ; 2 400 h/an en agriculture', 'Repos hebdomadaire de 24 h', '1,5 jour ouvrable par mois = 18 jours/an', 'SMIG fixé par décret', 'À travail égal, salaire égal'],
      kind: 'base',
    },
    {
      id: 'b-representation',
      title: 'Représentation des travailleurs et différends',
      intro: 'Qui défend les salariés et comment se règle un conflit.',
      sections: [
        {
          h: 'Les acteurs',
          body: `- ==Délégués du personnel== : élus par les travailleurs dans les établissements de ==plus de 20 travailleurs==, pour ==2 ans== (rééligibles). Ils présentent les réclamations à l'employeur et saisissent l'inspecteur du travail. Ils sont ==protégés== : leur licenciement exige l'accord de l'inspecteur du travail.
- ==Syndicats== : la liberté syndicale est garantie. Un syndicat défend les intérêts professionnels de ses membres et négocie les ==conventions collectives==.
- ==Inspecteur du travail== : contrôle l'application de la loi, conseille, concilie les parties et peut dresser des procès-verbaux.
- **Comité d'hygiène et de sécurité** et **médecin du travail** : veillent à la santé et à la sécurité.`,
        },
        {
          h: 'Le différend individuel',
          body: `C'est un conflit entre ==un travailleur et son employeur== (licenciement, salaire impayé).
1. Le travailleur saisit l'==inspecteur du travail== pour une ==tentative de conciliation== (obligatoire).
2. L'inspecteur dresse un procès-verbal : de ==conciliation== (accord, qui s'impose aux parties), de ==non-conciliation== ou de conciliation partielle.
3. En cas d'échec, l'affaire va devant le ==tribunal statuant en matière sociale==.`,
        },
        {
          h: 'Le différend collectif',
          body: `C'est un conflit entre ==un groupe de travailleurs== (ou un syndicat) et un ou plusieurs employeurs.
Procédure : ==conciliation== devant l'inspecteur du travail, puis ==arbitrage== par un conseil d'arbitrage.
La ==grève== (arrêt concerté du travail) et le ==lock-out== (fermeture par l'employeur) ne sont licites ==qu'après épuisement de cette procédure==. Sinon, ils sont irréguliers et peuvent être sanctionnés.`,
        },
      ],
      keys: ['Délégués : plus de 20 travailleurs, élus pour 2 ans, protégés', 'Inspecteur : contrôle et concilie', 'Individuel : conciliation obligatoire puis tribunal', 'Collectif : conciliation puis arbitrage', 'Grève licite après la procédure'],
      kind: 'base',
    },
  ],
  flash: [
    ['Durée légale du travail hors agriculture ?', '40 heures par semaine.'],
    ['Durée légale dans l\'agriculture ?', '2 400 heures par an.'],
    ['Repos hebdomadaire minimal ?', '24 heures consécutives, en principe le dimanche.'],
    ['Combien de jours de congé par mois de service ?', '1,5 jour ouvrable, soit 18 jours par an.'],
    ['Que signifie SMIG ?', 'Salaire minimum interprofessionnel garanti, fixé par décret.'],
    ['Âge minimal d\'emploi d\'un enfant ?', '14 ans.'],
    ['Durée du mandat des délégués du personnel ?', '2 ans, renouvelable.'],
    ['À partir de combien de travailleurs élit-on des délégués ?', 'Plus de 20 travailleurs.'],
    ['Que faut-il pour licencier un délégué du personnel ?', 'L\'autorisation de l\'inspecteur du travail.'],
    ['Première étape d\'un différend individuel ?', 'La tentative de conciliation devant l\'inspecteur du travail.'],
    ['Étapes d\'un différend collectif ?', 'Conciliation, puis arbitrage ; grève licite seulement après.'],
    ['Qu\'est-ce qu\'un lock-out ?', 'La fermeture de l\'entreprise par l\'employeur lors d\'un conflit collectif.'],
  ],
  qcm: [
    { q: 'Un travailleur a 8 mois de service effectif. Ses jours de congé :', o: ['8', '12', '18', '24'], a: 1, e: '8 × 1,5 = 12 jours ouvrables.' },
    { q: 'Le tribunal compétent après une non-conciliation :', o: ['tribunal administratif', 'tribunal statuant en matière sociale', 'cour suprême', 'tribunal militaire'], a: 1, e: '' },
    { q: 'Qui négocie les conventions collectives ?', o: ['l\'inspecteur', 'les syndicats et les employeurs', 'le maire', 'la CNPS'], a: 1, e: '' },
    { q: 'Le procès-verbal de conciliation :', o: ['n\'a aucune valeur', 's\'impose aux parties', 'est une simple proposition', 'va au tribunal'], a: 1, e: '' },
    { q: 'Une grève déclenchée sans conciliation ni arbitrage est :', o: ['licite', 'irrégulière', 'obligatoire', 'un lock-out'], a: 1, e: '' },
  ],
  tf: [
    { s: 'Le salaire peut être payé tous les trois mois.', v: false, why: 'Au plus tous les mois pour les mensuels.' },
    { s: 'La conciliation est obligatoire avant le tribunal pour un différend individuel.', v: true, why: '' },
  ],
  pairs: [['40 h', 'Semaine légale'], ['18 jours', 'Congé annuel'], ['Délégué', '2 ans'], ['Lock-out', 'Fermeture patronale']],
}
export default b
