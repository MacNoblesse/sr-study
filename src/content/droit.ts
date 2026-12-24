import type { Subject } from '../types'

const s: Subject = {
  id: 'droit',
  title: 'Droit du travail (Cameroun)',
  short: 'Droit du travail',
  semester: 'S6',
  ue: 'Droit et Entreprenariat',
  tags: ['Contrat', 'Essai', 'Suspension', 'Rupture', 'CNPS'],
  format: '2 h · définitions + vrai/faux justifié + questions théoriques + cas pratiques (essai, CDD, licenciement, pension).',
  patterns: [
    { src: 'Examens', what: 'Définir : droit du travail, contrat de travail, employeur, travailleur, chômage technique, pouvoir de direction, inspecteur du travail, engagement à l\'essai, licenciement, accident du travail.' },
    { src: 'Examens', what: 'Vrai/faux : contrat intuitu personae, fonctionnaires et Code du travail, liberté de rupture pendant l\'essai, nombre de catégories professionnelles.' },
    { src: 'Examens', what: 'Exceptions à la liberté de forme ; causes de suspension ; droits en cas de licenciement légitime ou abusif ; démission ; licenciement économique.' },
    { src: 'Cas pratiques', what: 'Fin d\'essai sans confirmation, rupture d\'un CDD avant terme, conditions de la pension vieillesse, formes de cessation du contrat.' },
  ],
  chapters: [
    {
      id: 'bases',
      title: 'Notions de base',
      intro: 'Code du travail : loi n° 92/007 du 14 août 1992.',
      sections: [
        {
          h: 'Définitions',
          body: `- **Droit du travail** : ensemble des règles qui régissent les ==relations entre employeurs et travailleurs== du secteur privé.
- **Contrat de travail** : convention par laquelle un travailleur s'engage à ==mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité== d'un employeur. Trois éléments : ==prestation de travail, rémunération, lien de subordination==.
- **Travailleur** : toute personne qui exerce une activité rémunérée sous l'autorité d'un employeur.
- **Employeur** : personne physique ou morale qui emploie un ou plusieurs travailleurs.
- **Inspecteur du travail** : fonctionnaire chargé de ==contrôler l'application de la législation==, de conseiller et de concilier les parties en cas de conflit.
- **Pouvoir de direction** : prérogatives de l'employeur : pouvoir ==réglementaire== (règlement intérieur), ==de direction== (organisation du travail) et ==disciplinaire== (sanctions).
- Le contrat est conclu ==intuitu personae== (en considération de la personne du travailleur).
- Les ==fonctionnaires ne relèvent pas== du Code du travail mais du Statut général de la Fonction publique.`,
        },
        {
          h: 'La forme du contrat',
          body: `Principe : ==liberté de forme== (le contrat peut être verbal).
Exceptions (écrit obligatoire) :
- ==CDD de plus de 3 mois== ;
- contrat nécessitant l'==installation du travailleur hors de sa résidence habituelle== ;
- contrat de ==travailleur étranger== (visa du ministre du Travail) ;
- ==engagement à l'essai==.
Le **règlement intérieur** est obligatoire dans les établissements d'au moins 20 salariés.`,
        },
      ],
      keys: ['Contrat : prestation, rémunération, subordination', 'Intuitu personae', 'Fonctionnaires : hors Code du travail', 'Écrit obligatoire : CDD > 3 mois, déplacement, étranger, essai'],
    },
    {
      id: 'contrats',
      title: 'Essai, CDD et CDI',
      intro: 'Les règles des cas pratiques.',
      sections: [
        {
          h: 'L\'engagement à l\'essai',
          body: `Période pendant laquelle les parties ==évaluent la relation== avant l'engagement définitif.
- Constaté ==par écrit==.
- Durée : selon la catégorie, ==6 mois au maximum renouvellement compris== (pour les cadres) ; renouvelable une fois.
- Pendant l'essai : ==chaque partie peut rompre librement==, sans préavis ni indemnité.
- Si l'essai arrive à terme et que le travailleur ==continue de travailler sans confirmation==, il est ==définitivement engagé== (CDI, ancienneté depuis le début de l'essai).`,
        },
        {
          h: 'CDD et CDI',
          body: `- **CDD** : terme précis fixé à l'avance. Durée ==maximale 2 ans, renouvelable une fois==. Au-delà, il devient un CDI.
- Rupture d'un CDD avant terme possible seulement pour ==faute lourde==, ==force majeure== ou ==accord des parties== ; sinon dommages-intérêts.
- **CDI** : sans terme ; peut être rompu par chacune des parties (démission, licenciement) avec ==préavis==.`,
        },
      ],
      keys: ['Essai : écrit, rupture libre', 'Pas de confirmation à la fin → embauche définitive', 'CDD : 2 ans max, renouvelable une fois', 'Rupture CDD : faute lourde, force majeure, accord'],
    },
    {
      id: 'suspension',
      title: 'Suspension du contrat',
      intro: 'Le contrat est mis en pause sans être rompu.',
      sections: [
        {
          h: 'Les causes',
          body: `- ==Maladie== du travailleur (dans la limite de 6 mois, prolongeable jusqu'au remplacement).
- ==Accident du travail== ou maladie professionnelle.
- ==Congé de maternité== (14 semaines).
- Service militaire ou réquisition.
- ==Chômage technique== (6 mois maximum).
- Grève régulière, ==mise à pied== disciplinaire (8 jours maximum), détention préventive.
- Fermeture temporaire de l'établissement.
**Chômage technique** : interruption collective de tout ou partie de l'activité due à des difficultés économiques ou un événement imprévu ; le salaire est remplacé par une indemnité négociée.
**Accident du travail** : accident survenu ==par le fait ou à l'occasion du travail==, y compris sur le trajet domicile-travail.`,
        },
      ],
      keys: ['Maladie, accident, maternité 14 semaines', 'Chômage technique ≤ 6 mois', 'Mise à pied = sanction'],
    },
    {
      id: 'rupture',
      title: 'Rupture et retraite',
      intro: 'Comment le contrat prend fin, et ce qui est dû.',
      sections: [
        {
          h: 'Formes de cessation',
          body: `==Démission==, ==licenciement== (personnel ou économique), ==départ à la retraite==, ==décès==, ==force majeure==, ==arrivée du terme du CDD==, ==accord des parties==.
- **Démission** : rupture à l'initiative du travailleur, ==par écrit==, avec respect du ==préavis==.
- **Licenciement** : rupture à l'initiative de l'employeur, ==notifiée par écrit== avec le motif.
- **Résiliation unilatérale** : rupture décidée par une seule des parties.`,
        },
        {
          h: 'Droits du travailleur licencié',
          body: `| Licenciement légitime | Licenciement abusif |
|---|---|
| préavis (ou indemnité compensatrice) | les mêmes droits |
| indemnité de licenciement (si ≥ 2 ans d'ancienneté, sauf faute lourde) | + ==dommages-intérêts== |
| indemnité de congés payés | |
| ==certificat de travail== | |
**Licenciement économique** : suppression ou transformation d'emploi pour raison économique. Procédure : réunir les ==délégués du personnel==, chercher des alternatives, ==informer l'inspecteur du travail==, respecter un ordre des licenciements (compétence, ancienneté, charges de famille).`,
        },
        {
          h: 'Pension et cotisations',
          body: `**Pension vieillesse** (CNPS) : âge de ==60 ans==, au moins ==180 mois d'assurance (15 ans)==, ==20 ans d'immatriculation==, et cessation de toute activité salariée.
Cotisation PVID (pension vieillesse, invalidité, décès) : ==8,4 % du salaire, plafonné à 750 000 FCFA== : 4,2 % salarié + 4,2 % employeur.
Autres retenues du salarié : IRPP, CAC, CRTV, Crédit foncier (1 %), taxe de développement local.
**Cotisations patronales** : part de l'employeur aux charges sociales (CNPS : prestations familiales, accidents du travail, part de la pension ; FNE, Crédit foncier).`,
        },
      ],
      keys: ['7 formes de cessation', 'Abusif = droits normaux + dommages-intérêts', 'Économique : délégués + inspecteur', 'Pension : 60 ans, 180 mois, 20 ans d\'immatriculation', 'PVID 8,4 % (4,2 + 4,2), plafond 750 000'],
    },
  ],
  flash: [
    ['Texte qui régit le droit du travail au Cameroun ?', 'La loi n° 92/007 du 14 août 1992 portant Code du travail.'],
    ['Définir le contrat de travail.', 'Convention par laquelle un travailleur met son activité, contre rémunération, sous l\'autorité d\'un employeur.'],
    ['Trois éléments du contrat de travail ?', 'Prestation de travail, rémunération, lien de subordination.'],
    ['Que signifie intuitu personae ?', 'Conclu en considération de la personne : le travailleur ne peut se faire remplacer.'],
    ['Les fonctionnaires sont-ils régis par le Code du travail ?', 'Non, par le Statut général de la Fonction publique.'],
    ['Exceptions à la liberté de forme ?', 'CDD > 3 mois, installation hors résidence, travailleur étranger, essai.'],
    ['Rôle de l\'inspecteur du travail ?', 'Contrôler l\'application de la loi, conseiller, concilier.'],
    ['Les trois pouvoirs de l\'employeur ?', 'Réglementaire, de direction, disciplinaire.'],
    ['Rupture pendant l\'essai ?', 'Libre pour chaque partie, sans préavis ni indemnité.'],
    ['Fin de l\'essai sans confirmation, le travailleur continue ?', 'Il est définitivement engagé.'],
    ['Durée maximale d\'un CDD ?', '2 ans, renouvelable une fois.'],
    ['Causes de rupture d\'un CDD avant terme ?', 'Faute lourde, force majeure, accord des parties.'],
    ['Durée du congé de maternité ?', '14 semaines.'],
    ['Durée maximale du chômage technique ?', '6 mois.'],
    ['Définir l\'accident du travail.', 'Accident survenu par le fait ou à l\'occasion du travail, y compris sur le trajet.'],
    ['Droits en cas de licenciement abusif ?', 'Préavis, indemnités de licenciement et de congés, certificat + dommages-intérêts.'],
    ['Procédure de licenciement économique ?', 'Consulter les délégués du personnel, informer l\'inspecteur du travail, respecter l\'ordre des licenciements.'],
    ['Conditions de la pension vieillesse ?', '60 ans, 180 mois d\'assurance, 20 ans d\'immatriculation, cessation d\'activité.'],
    ['Taux de cotisation PVID ?', '8,4 % (4,2 % salarié + 4,2 % employeur), plafonné à 750 000 FCFA.'],
    ['Formes de cessation du contrat ?', 'Démission, licenciement, retraite, décès, force majeure, fin de CDD, accord des parties.'],
    ['La mise à pied est-elle une sanction ?', 'Oui, une sanction disciplinaire qui suspend le contrat.'],
    ['Seuil d\'obligation du règlement intérieur ?', '20 salariés.'],
  ],
  qcm: [
    { q: 'Le contrat de travail est conclu intuitu personae :', o: ['Vrai', 'Faux'], a: 0, e: '' },
    { q: 'Les fonctionnaires sont régis par le Code du travail :', o: ['Vrai', 'Faux'], a: 1, e: 'Statut général de la Fonction publique.' },
    { q: 'Pendant l\'essai, les parties peuvent rompre librement :', o: ['Vrai', 'Faux'], a: 0, e: '' },
    { q: 'Un CDD de 6 mois doit être :', o: ['verbal', 'écrit', 'notarié', 'publié'], a: 1, e: 'Écrit obligatoire au-delà de 3 mois.' },
    { q: 'Durée maximale d\'un CDD :', o: ['1 an', '2 ans', '3 ans', '5 ans'], a: 1, e: '' },
    { q: 'Ce n\'est PAS une cause de suspension :', o: ['maladie', 'maternité', 'démission', 'chômage technique'], a: 2, e: 'La démission rompt le contrat.' },
    { q: 'En cas de licenciement abusif, le travailleur obtient en plus :', o: ['une promotion', 'des dommages-intérêts', 'une retraite anticipée', 'rien'], a: 1, e: '' },
    { q: 'Âge légal de la pension vieillesse :', o: ['55 ans', '60 ans', '65 ans', '50 ans'], a: 1, e: '' },
    { q: 'Taux total de cotisation PVID :', o: ['4,2 %', '7 %', '8,4 %', '12 %'], a: 2, e: '' },
    { q: 'Celui qui concilie les parties en cas de conflit individuel :', o: ['le maire', 'l\'inspecteur du travail', 'le délégué', 'le notaire'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Cas : Paul est engagé à l\'essai pour 6 mois. À la fin, l\'employeur ne lui dit rien et Paul continue de travailler. Trois mois plus tard, on le renvoie en disant qu\'il est « toujours à l\'essai ». Qu\'en pensez-vous ?',
      pts: 4,
      model: `- **Problème** : un travailleur qui poursuit son activité après l'essai sans confirmation est-il encore à l'essai ?
- **Règle** : l'essai ne peut dépasser la durée légale (6 mois au plus, renouvellement compris). S'il se poursuit sans rupture, le travailleur est réputé ==définitivement engagé==.
- **Application** : Paul est en CDI depuis la fin de l'essai (ancienneté depuis le début). Son renvoi est un licenciement : il faut un motif légitime, une notification écrite et le préavis. À défaut, c'est un **licenciement abusif** : préavis, indemnités et dommages-intérêts.`,
      keys: ['Problème posé', 'Règle de l\'essai', 'Requalification en CDI', 'Conséquences du renvoi'],
    },
    {
      q: 'Quelles sont les causes de suspension du contrat de travail ?',
      pts: 3,
      model: `Maladie du travailleur (6 mois), accident du travail ou maladie professionnelle, congé de maternité (14 semaines), service militaire, chômage technique (6 mois max), grève, mise à pied disciplinaire, détention préventive, fermeture temporaire de l'établissement.
Pendant la suspension, le contrat n'est pas rompu : le travailleur retrouve son poste à la fin.`,
      keys: ['Au moins 5 causes', 'Durées', 'Effet de la suspension'],
    },
  ],
  pairs: [
    ['Intuitu personae', 'En considération de la personne'],
    ['Faute lourde', 'Rupture du CDD avant terme'],
    ['14 semaines', 'Congé de maternité'],
    ['6 mois', 'Chômage technique max'],
    ['60 ans', 'Pension vieillesse'],
    ['8,4 %', 'Cotisation PVID'],
    ['Inspecteur du travail', 'Contrôle et conciliation'],
    ['Mise à pied', 'Sanction disciplinaire'],
  ],
  order: [
    { title: 'Méthode du cas pratique', items: ['Résumer les faits', 'Poser le problème de droit', 'Énoncer la règle', 'Appliquer aux faits', 'Conclure'] },
  ],
  tf: [
    { s: 'Le contrat de travail doit toujours être écrit.', v: false, why: 'Principe de liberté de forme, avec exceptions.' },
    { s: 'Il existe 12 catégories socio-professionnelles.', v: true, why: '12 catégories, pas 16.' },
    { s: 'La démission doit respecter un préavis.', v: true, why: '' },
    { s: 'Un CDD peut être rompu à tout moment sans motif.', v: false, why: 'Seulement faute lourde, force majeure ou accord.' },
    { s: 'Le travailleur a une obligation de loyauté envers l\'employeur.', v: true, why: 'Et souvent de non-concurrence.' },
  ],
}
export default s
