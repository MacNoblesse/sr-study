import type { Subject } from '../types'

const s: Subject = {
  id: 'entreprise',
  title: 'Entrepreneuriat et création d\'entreprise',
  short: 'Entrepreneuriat',
  semester: 'S6',
  ue: 'Droit et Entreprenariat',
  tags: ['Entreprise', 'Business plan', 'Étude de marché', 'Création', 'Management'],
  format: 'CC 1 h 30, examen 2 h · définitions + questions de réflexion + QCM / vrai-faux.',
  patterns: [
    { src: 'CC et examens', what: 'Définir entreprise, entrepreneur, intrapreneuriat, environnement, organisation, management, cycle d\'exploitation.' },
    { src: 'CC et examens', what: 'Schéma des relations entreprise-tiers ; rôle de l\'entrepreneur ; 2 modèles de création ; étapes du processus de création.' },
    { src: 'Examens', what: 'Étude de marché et business plan (importance, lien), pièces pour créer une société au Cameroun, guichet unique (CFCE), facteurs d\'échec, fonctions du management.' },
    { src: 'QCM', what: 'Objectif de l\'entreprise, qualités selon Schumpeter, classification par effectif, secteurs d\'activité, types d\'entreprises.' },
  ],
  chapters: [
    {
      id: 'entreprise',
      title: 'L\'entreprise et son environnement',
      intro: 'Définitions et classifications.',
      sections: [
        {
          h: 'Définitions',
          body: `- **Entreprise** : ==unité économique autonome== qui combine des moyens (humains, matériels, financiers) pour ==produire des biens ou services== destinés à un marché, en vue de réaliser un profit (créer de la valeur).
- **Entrepreneur** : personne qui ==identifie une opportunité, prend le risque== de créer et diriger une activité.
- **Intrapreneuriat** : esprit d'entreprendre ==à l'intérieur d'une entreprise existante== (un salarié porte un projet innovant).
- **Environnement** : ensemble des acteurs et facteurs extérieurs qui influencent l'entreprise (économique, politique, juridique, social, technologique, écologique : PESTEL).
- **Organisation** : façon dont l'entreprise répartit les tâches, les rôles et l'autorité.
- **Management** : art de ==diriger, coordonner et contrôler== l'entreprise pour atteindre ses objectifs.
- **Cycle d'exploitation** : suite d'opérations ==achat → production → vente → encaissement==.
- **Entreprise vs société** : la société est une ==forme juridique== (personne morale) ; une entreprise peut être individuelle sans être une société.`,
        },
        {
          h: 'Relations avec les tiers',
          body: `L'entreprise échange avec : ==clients== (ventes), ==fournisseurs== (achats), ==salariés== (travail contre salaire), ==État== (impôts, subventions), ==banques== (crédits, intérêts), ==actionnaires== (apports, dividendes), concurrents, organismes sociaux (CNPS).
[[schema:entreprise-tiers]]`,
        },
        {
          h: 'Classifications',
          body: `- **Secteurs** : primaire (agriculture, mines), secondaire (industrie, BTP), tertiaire (services), quaternaire (information, numérique).
- **Taille (effectif)**, au Cameroun (loi PME de 2010) : ==TPE ≤ 5== salariés, ==PE 6 à 20==, ==ME 21 à 100==, GE au-delà.
- **Forme juridique** : entreprise individuelle (Ets), SARL, SA, SAS, SNC, GIE, entreprises publiques et parapubliques.
- **Objectif principal** d'une entreprise privée : réaliser un ==profit== (créer de la valeur).`,
        },
      ],
      keys: ['Entreprise : combine des moyens pour produire et vendre', 'Cycle : achat → production → vente → encaissement', 'Tiers : clients, fournisseurs, salariés, État, banques, actionnaires', 'TPE ≤ 5, PE 6-20, ME 21-100'],
    },
    {
      id: 'entrepreneur',
      title: 'L\'entrepreneur',
      intro: 'Profil, motivations et rôle.',
      sections: [
        {
          h: 'Profil et rôle',
          body: `Selon **Schumpeter**, l'entrepreneur est un ==innovateur== : il introduit de nouveaux produits, procédés, marchés ou organisations (« destruction créatrice »).
Qualités : ==innovation, vision, prise de risque==, initiative, persévérance, sens de l'organisation, leadership, personnalité dynamique.
Rôle : identifier l'opportunité, réunir les ressources, organiser, décider, créer des emplois et de la richesse.
Motivations : indépendance, réalisation de soi, gain, sortir du chômage, passion, exploiter une idée.`,
        },
        {
          h: 'Sources d\'idées',
          body: `Expérience professionnelle, loisirs et passions, besoins non satisfaits observés autour de soi, veille (salons, internet), innovation technologique, imitation/adaptation d'un concept étranger, franchise, reprise d'entreprise.
Une **opportunité d'affaires** est une idée qui répond à un ==besoin solvable== sur un marché.`,
        },
      ],
      keys: ['Schumpeter : innovation, vision, prise de risque', 'Opportunité = besoin solvable'],
    },
    {
      id: 'creation',
      title: 'Créer son entreprise',
      intro: 'De l\'idée au lancement.',
      sections: [
        {
          h: 'Modèles et étapes',
          body: `Deux modèles de création :
- ==Création ex nihilo== (à partir de rien).
- ==Reprise== d'une entreprise existante (ou franchise, essaimage).
Étapes du processus :
1. Trouver ==l'idée== et la valider.
2. Faire ==l'étude de marché==.
3. Rédiger le ==business plan== (plan d'affaires).
4. Trouver le ==financement== (apport, banque, microfinance, subventions).
5. Accomplir les ==formalités juridiques==.
6. ==Lancer== l'activité et suivre.`,
        },
        {
          h: 'Étude de marché et business plan',
          body: `- **Étude de marché** : analyse de l'offre (concurrents), de la demande (clients, besoins, prix acceptables) et de l'environnement. Outils : ==questionnaire== (série de questions écrites à un échantillon) ; un **sondage** est l'enquête menée auprès d'un échantillon représentatif pour en déduire l'opinion d'une population.
- **Business plan** : document qui présente le projet (équipe, offre, marché, stratégie marketing, organisation, plan financier sur 3 ans) pour ==convaincre les financeurs== et piloter le projet.
- **Lien** : ==l'étude de marché alimente le business plan== (chiffre d'affaires prévisionnel, prix, stratégie).
- Objectif du marketing : connaître et satisfaire les clients de façon rentable.`,
        },
        {
          h: 'Formalités au Cameroun',
          body: `Guichet unique : le ==CFCE== (Centre de Formalités de Création des Entreprises), création en quelques jours.
Pièces courantes pour une société : ==statuts== signés, déclaration de souscription et de versement (DSV), copie de la ==CNI== des associés, ==extrait de casier judiciaire== du gérant, ==plan de localisation==, attestation de domiciliation bancaire. On obtient l'immatriculation au ==RCCM== et le ==NIU== (numéro fiscal).`,
        },
      ],
      keys: ['Ex nihilo ou reprise', 'Idée → marché → business plan → financement → formalités → lancement', 'Étude de marché alimente le business plan', 'CFCE, RCCM, NIU'],
    },
    {
      id: 'management',
      title: 'Management et risques',
      intro: 'Faire vivre l\'entreprise.',
      sections: [
        {
          h: 'Fonctions du management',
          body: `Fayol (POCCC) : ==prévoir, organiser, commander, coordonner, contrôler==.
Version moderne souvent attendue (6 fonctions) : ==planifier, organiser, diriger, contrôler, recruter (staffing), motiver==.`,
        },
        {
          h: 'Risques et échecs',
          body: `Principal risque après la création : le ==risque financier== (manque de trésorerie).
Facteurs d'échec : ==étude de marché insuffisante==, ==sous-financement== / mauvaise gestion de la trésorerie, manque de compétences en gestion, mauvais choix d'associés, concurrence, environnement fiscal lourd.
Au Cameroun, beaucoup d'entreprises disparaissent dans les premières années : d'où l'importance de l'accompagnement (incubateurs, APME).`,
        },
      ],
      keys: ['Fayol : prévoir, organiser, commander, coordonner, contrôler', 'Risque n°1 : trésorerie', 'Échecs : marché mal étudié, sous-financement, gestion'],
    },
  ],
  flash: [
    ['Définir l\'entreprise.', 'Unité économique autonome qui combine des moyens pour produire des biens ou services vendus sur un marché.'],
    ['Définir l\'entrepreneur.', 'Personne qui identifie une opportunité et prend le risque de créer et diriger une activité.'],
    ['Définir l\'intrapreneuriat.', 'L\'esprit d\'entreprendre à l\'intérieur d\'une entreprise existante.'],
    ['Définir le management.', 'L\'art de diriger, coordonner et contrôler une organisation vers ses objectifs.'],
    ['Cycle d\'exploitation ?', 'Achat → production → vente → encaissement.'],
    ['Entreprise vs société ?', 'La société est une forme juridique (personne morale) ; une entreprise peut être individuelle.'],
    ['Tiers en relation avec l\'entreprise ?', 'Clients, fournisseurs, salariés, État, banques, actionnaires.'],
    ['Classification par effectif au Cameroun ?', 'TPE ≤ 5, PE 6-20, ME 21-100, GE > 100.'],
    ['Qualités de l\'entrepreneur selon Schumpeter ?', 'Innovation, vision, prise de risque.'],
    ['Deux modèles de création ?', 'Création ex nihilo et reprise d\'entreprise.'],
    ['Étapes de la création ?', 'Idée, étude de marché, business plan, financement, formalités, lancement.'],
    ['Questionnaire vs sondage ?', 'Le questionnaire est l\'outil (questions) ; le sondage est l\'enquête sur un échantillon représentatif.'],
    ['À quoi sert le business plan ?', 'Présenter le projet et convaincre les financeurs ; piloter l\'activité.'],
    ['Lien étude de marché / business plan ?', 'L\'étude de marché fournit les données (CA, prix, cible) du business plan.'],
    ['Guichet unique de création au Cameroun ?', 'Le CFCE.'],
    ['Pièces pour créer une société au Cameroun ?', 'Statuts, DSV, CNI, casier judiciaire, plan de localisation → RCCM et NIU.'],
    ['Principal risque après la création ?', 'Le risque financier (trésorerie).'],
    ['4 facteurs d\'échec ?', 'Mauvaise étude de marché, sous-financement, manque de compétences, mauvais associés.'],
    ['Fonctions du management selon Fayol ?', 'Prévoir, organiser, commander, coordonner, contrôler.'],
    ['Qu\'est-ce qu\'une opportunité d\'affaires ?', 'Une idée qui répond à un besoin solvable sur un marché.'],
  ],
  qcm: [
    { q: 'L\'objectif principal d\'une entreprise privée :', o: ['payer des impôts', 'réaliser un profit', 'embaucher', 'faire de la publicité'], a: 1, e: '' },
    { q: 'Qualités de l\'entrepreneur selon Schumpeter (plusieurs choix) :', o: ['innovation', 'vision', 'prise de risque', 'aversion au changement'], a: [0, 1, 2], e: '' },
    { q: 'Au Cameroun, une entreprise de 15 salariés est une :', o: ['TPE', 'PE', 'ME', 'GE'], a: 1, e: 'PE : 6 à 20.' },
    { q: 'Le secteur tertiaire regroupe :', o: ['l\'agriculture', 'l\'industrie', 'les services', 'les mines'], a: 2, e: '' },
    { q: 'Le guichet unique de création d\'entreprises au Cameroun :', o: ['CNPS', 'CFCE', 'APME', 'MINEFOP'], a: 1, e: '' },
    { q: 'Document qui présente le projet aux financeurs :', o: ['statuts', 'business plan', 'RCCM', 'bilan'], a: 1, e: '' },
    { q: 'Pour entreprendre, il faut d\'abord (plusieurs choix) :', o: ['une idée', 'un projet', 'une étude de marché', 'un gros bureau'], a: [0, 1, 2], e: '' },
    { q: 'Prévoir, organiser, commander, coordonner, contrôler sont les fonctions selon :', o: ['Taylor', 'Fayol', 'Schumpeter', 'Porter'], a: 1, e: '' },
    { q: 'Le principal risque juste après la création :', o: ['juridique', 'financier', 'climatique', 'technologique'], a: 1, e: '' },
    { q: 'L\'intrapreneuriat se déroule :', o: ['dans une entreprise existante', 'au chômage', 'à l\'étranger', 'dans l\'administration fiscale'], a: 0, e: '' },
  ],
  open: [
    {
      q: 'Montrer l\'importance de l\'étude de marché et du business plan, et la relation entre les deux.',
      pts: 4,
      model: `- **Étude de marché** : elle vérifie qu'il existe une demande, mesure la concurrence et fixe un prix acceptable ; elle réduit le risque d'échec.
- **Business plan** : il formalise le projet (offre, stratégie, organisation, prévisions financières), sert à convaincre banques et investisseurs et devient un tableau de bord.
- **Relation** : l'étude de marché fournit les hypothèses chiffrées (clientèle, volume, prix) qui permettent de bâtir le chiffre d'affaires prévisionnel et la stratégie du business plan. Sans étude de marché, le business plan n'est pas crédible.`,
      keys: ['Rôle de l\'étude', 'Rôle du BP', 'Lien de dépendance'],
    },
    {
      q: 'Présenter sous forme de schéma les relations entre l\'entreprise et ses tiers.',
      pts: 3,
      model: `Entreprise au centre, flux vers :
- Clients : biens/services ↔ paiements.
- Fournisseurs : achats ↔ règlements.
- Salariés : travail ↔ salaires.
- État : impôts et taxes ↔ infrastructures, subventions.
- Banques : crédits ↔ intérêts et remboursements.
- Actionnaires/associés : apports ↔ dividendes.`,
      keys: ['Au moins 5 tiers', 'Flux dans les deux sens'],
    },
  ],
  pairs: [
    ['Schumpeter', 'Entrepreneur innovateur'],
    ['Fayol', 'Fonctions du management'],
    ['CFCE', 'Guichet unique'],
    ['RCCM', 'Registre du commerce'],
    ['NIU', 'Identifiant fiscal'],
    ['Ex nihilo', 'Création à partir de rien'],
    ['TPE', '5 salariés au plus'],
    ['Business plan', 'Convaincre les financeurs'],
  ],
  order: [
    { title: 'Processus de création', items: ['Idée', 'Étude de marché', 'Business plan', 'Financement', 'Formalités', 'Lancement'] },
    { title: 'Cycle d\'exploitation', items: ['Achat', 'Stockage', 'Production', 'Vente', 'Encaissement'] },
  ],
  tf: [
    { s: 'Toute entreprise est une société.', v: false, why: 'L\'entreprise individuelle n\'est pas une société.' },
    { s: 'L\'étude de marché précède le business plan.', v: true, why: '' },
    { s: 'Le manque de trésorerie est une cause fréquente d\'échec.', v: true, why: '' },
    { s: 'L\'intrapreneur crée sa propre entreprise hors de son employeur.', v: false, why: 'Il entreprend au sein de son entreprise.' },
  ],
}
export default s
