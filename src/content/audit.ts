import type { Subject } from '../types'

const s: Subject = {
  id: 'audit',
  title: 'Audit des systèmes et réseaux',
  short: 'Audit',
  semester: 'S6',
  ue: 'Audit et Multimédia',
  tags: ['Démarche', 'Risques', 'ISO 27000', 'COBIT', 'Déontologie'],
  format: '2 h · définitions + questions de cours + QCM (une ou plusieurs réponses) + tableau risques / menaces / impacts.',
  patterns: [
    { src: 'Juin 2021 · Juin 2022', what: 'Définir audit informatique, risque, menace, impact, auditeur ; 2 règles de déontologie ; référentiels et exemples.' },
    { src: 'Juin 2021 · Juin 2022', what: 'Étapes de la démarche d\'audit ; politique de sécurité et son élaboration ; tableau risques / menaces / impacts.' },
    { src: 'QCM', what: 'ISO 27005 pour les risques, méthodes MEHARI / EBIOS (pas COBIT), audit interne commandité par la direction, refus de l\'admin → informer la direction, preuves = informations vérifiables.' },
  ],
  chapters: [
    {
      id: 'notions',
      title: 'Notions et déontologie',
      intro: 'Le vocabulaire exact attendu dans les définitions.',
      sections: [
        {
          h: 'Définitions',
          body: `- **Audit informatique** : ==examen méthodique et indépendant== du système d'information pour évaluer sa sécurité, sa performance, sa conformité et sa gouvernance, et formuler des recommandations.
- **Auditeur** : professionnel compétent et indépendant qui conduit l'audit (**interne** : salarié de l'entreprise rattaché à la direction ; **externe** : cabinet).
- **Menace** : ==cause potentielle== d'un incident (virus, pirate, incendie, erreur humaine).
- **Vulnérabilité** : faiblesse exploitable par une menace.
- **Risque** : ==possibilité qu'une menace exploite une vulnérabilité== et cause un dommage. Risque = menace × vulnérabilité × impact.
- **Impact** : ==conséquence== pour l'organisation (perte financière, image, arrêt d'activité).
[[schema:risk]]`,
        },
        {
          h: 'Déontologie et preuves',
          body: `Règles de déontologie de l'auditeur : ==indépendance==, ==confidentialité (secret professionnel)==, ==objectivité==, ==compétence==, intégrité.
- **Preuves d'audit** : informations ==vérifiables== qui fondent les constats. Les plus fiables sont les preuves **documentées et externes** (plus que les déclarations orales).
- L'auditeur ne vérifie pas tout : il ==sélectionne par sondage== et peut ==faire appel à un expert==.
- Outils pour détecter les anomalies : contrôles physiques, sondages, revue analytique / de vraisemblance, entretiens, outils de scan (Nmap, Nessus).
- Si l'administrateur refuse de collaborer : ==informer la direction== (le commanditaire).
- L'**audit interne** est commandité par la ==direction générale==.`,
        },
      ],
      keys: ['Risque = menace × vulnérabilité × impact', 'Indépendance, confidentialité, objectivité, compétence', 'Preuves vérifiables, sondage', 'Refus → informer la direction'],
    },
    {
      id: 'demarche',
      title: 'La démarche d\'audit',
      intro: 'Une mission se déroule toujours dans le même ordre.',
      sections: [
        {
          h: 'Les étapes',
          body: `1. **Lettre de mission / acceptation** : objectifs, périmètre, délais, commanditaire.
2. **Planification** : prise de connaissance, programme de travail.
3. **Collecte** : entretiens, documents, observation, outils techniques.
4. **Analyse et tests** : comparaison au référentiel, ==classification des constats== (gravité).
5. **Rapport** : constats, risques, ==recommandations== priorisées, restitution à la direction.
6. **Suivi** : vérifier la mise en œuvre des recommandations.
[[schema:audit-steps]]`,
        },
        {
          h: 'Types d\'audit',
          body: `- **Audit organisationnel** : politiques, procédures, rôles.
- **Audit technique** : configuration, tests d'intrusion, architecture réseau.
- **Audit de conformité** : respect d'une norme ou d'une loi.
- **Audit social** : politique RH, motivation, conditions de travail, effectifs.
Les normes générales d'audit sont ==obligatoires== pour l'auditeur.`,
        },
      ],
      keys: ['Mission → planification → collecte → analyse → rapport → suivi', 'Constats classés, recommandations priorisées'],
    },
    {
      id: 'referentiels',
      title: 'Référentiels et analyse des risques',
      intro: 'Sur quoi s\'appuyer pour juger.',
      sections: [
        {
          h: 'Normes et référentiels',
          body: `Un **référentiel** est un ensemble de ==bonnes pratiques ou d'exigences reconnues== qui sert de base de comparaison.
| Référentiel | Objet |
|---|---|
| ==ISO 27001== | exigences d'un SMSI (certifiable) |
| ==ISO 27002== | guide des mesures de sécurité |
| ==ISO 27005== | gestion des risques de sécurité |
| COBIT | gouvernance et contrôle du SI |
| ITIL | gestion des services informatiques |
| CMMI | maturité des processus |`,
        },
        {
          h: 'Méthodes d\'analyse des risques',
          body: `==EBIOS== (France, ANSSI), ==MEHARI== (CLUSIF), ==CRAMM== (Royaume-Uni), OCTAVE. ==COBIT n'est pas une méthode d'analyse de risques==.
Exemple de tableau attendu :
| Risque | Menace | Impact |
|---|---|---|
| Perte de données | panne disque, rançongiciel | arrêt d'activité |
| Vol d'information | intrusion, employé malveillant | perte de clients, sanctions |
| Indisponibilité du réseau | DoS, coupure électrique | perte de chiffre d'affaires |
| Infection virale | pièce jointe piégée | corruption des données |`,
        },
        {
          h: 'Politique de sécurité',
          body: `La **PSSI** est le document qui fixe les ==règles et objectifs de sécurité== de l'organisation.
Élaboration :
1. Définir le périmètre et obtenir l'engagement de la direction.
2. Inventorier les actifs et analyser les risques.
3. Rédiger les règles (accès, mots de passe, sauvegardes, poste de travail…).
4. Valider et diffuser ; ==sensibiliser== le personnel.
5. Contrôler, auditer et mettre à jour.`,
        },
      ],
      keys: ['27001 SMSI ; 27002 mesures ; 27005 risques', 'EBIOS, MEHARI, CRAMM (pas COBIT)', 'PSSI : périmètre, risques, règles, sensibilisation, contrôle'],
    },
  ],
  flash: [
    ['Définir l\'audit informatique.', 'Examen méthodique et indépendant du SI pour évaluer sécurité, performance, conformité, et recommander.'],
    ['Définir un risque.', 'La possibilité qu\'une menace exploite une vulnérabilité et cause un dommage.'],
    ['Définir une menace.', 'Cause potentielle d\'un incident.'],
    ['Définir un impact.', 'La conséquence d\'un incident pour l\'organisation.'],
    ['Deux règles de déontologie de l\'auditeur ?', 'Indépendance et confidentialité (aussi objectivité, compétence).'],
    ['Source d\'information la plus fiable pour l\'auditeur ?', 'Les preuves documentées et externes.'],
    ['Qu\'est-ce qu\'un référentiel ? Exemples ?', 'Base de bonnes pratiques reconnues : COBIT, ITIL, ISO 27001/27002.'],
    ['Norme de gestion des risques de sécurité ?', 'ISO 27005.'],
    ['Norme du SMSI certifiable ?', 'ISO 27001.'],
    ['Trois méthodes d\'analyse de risques ?', 'EBIOS, MEHARI, CRAMM.'],
    ['Étapes de la démarche d\'audit ?', 'Mission, planification, collecte, analyse/tests, rapport, suivi.'],
    ['Qui commandite un audit interne ?', 'La direction générale.'],
    ['Que faire si l\'administrateur refuse de collaborer ?', 'Informer la direction.'],
    ['Qu\'est-ce qu\'une preuve d\'audit ?', 'Une information vérifiable qui fonde un constat.'],
    ['L\'auditeur doit-il tout vérifier ?', 'Non, il procède par sondage et peut faire appel à un expert.'],
    ['Qu\'est-ce qu\'une PSSI ?', 'La politique de sécurité du SI : règles et objectifs de sécurité.'],
    ['Étapes d\'élaboration d\'une PSSI ?', 'Périmètre, analyse des risques, rédaction des règles, diffusion/sensibilisation, contrôle.'],
    ['Que contient le rapport d\'audit ?', 'Constats, risques associés, recommandations priorisées.'],
  ],
  qcm: [
    { q: 'Exemples de risques informatiques (plusieurs choix) :', o: ['Virus', 'Vol d\'information', 'Chevaux de Troie', 'Mise à jour'], a: [0, 1, 2], e: '' },
    { q: 'Norme dédiée à la gestion des risques de sécurité :', o: ['ISO 27001', 'ISO 27002', 'ISO 27005', 'ISO 9001'], a: 2, e: '' },
    { q: 'Ce n\'est PAS une méthode d\'analyse des risques :', o: ['MEHARI', 'EBIOS', 'COBIT', 'CRAMM'], a: 2, e: 'COBIT = gouvernance.' },
    { q: 'L\'audit interne est commandité par :', o: ['l\'administrateur', 'la direction', 'un client', 'l\'État'], a: 1, e: '' },
    { q: 'L\'administrateur refuse l\'accès aux serveurs. L\'auditeur :', o: ['force l\'accès', 'abandonne', 'informe la direction', 'invente les constats'], a: 2, e: '' },
    { q: 'Les preuves d\'audit sont :', o: ['des opinions', 'des informations vérifiables', 'des rumeurs', 'des intentions'], a: 1, e: '' },
    { q: 'Face à un grand volume d\'éléments, l\'auditeur (plusieurs choix) :', o: ['vérifie tout', 'sélectionne des éléments', 'fait appel à un expert', 'ignore le sujet'], a: [1, 2], e: '' },
    { q: 'Outils pour détecter les anomalies (plusieurs choix) :', o: ['Contrôles physiques', 'Sondage', 'Revue de vraisemblance', 'Intuition seule'], a: [0, 1, 2], e: '' },
    { q: 'Rôles de l\'auditeur (plusieurs choix) :', o: ['Évaluer la performance du SI', 'Vérifier la conformité', 'Évaluer la gouvernance', 'Corriger lui-même les failles'], a: [0, 1, 2], e: 'Il recommande, il ne corrige pas.' },
    { q: 'La première étape d\'une mission d\'audit :', o: ['Rapport', 'Lettre de mission / acceptation', 'Tests', 'Suivi'], a: 1, e: '' },
    { q: 'Un audit social porte sur (plusieurs choix) :', o: ['la motivation des salariés', 'les conditions de travail', 'l\'effectif', 'les pare-feu'], a: [0, 1, 2], e: '' },
  ],
  open: [
    {
      q: 'Présenter les étapes de la démarche d\'audit.',
      pts: 4,
      model: `1. **Acceptation de la mission** (lettre de mission : objectifs, périmètre, délais).
2. **Planification** : prise de connaissance de l'entité, programme de travail.
3. **Collecte des informations** : entretiens, documents, observations, outils.
4. **Analyse et tests** : comparaison au référentiel, classification des constats.
5. **Rapport** : constats, risques, recommandations ; restitution à la direction.
6. **Suivi** des recommandations.`,
      keys: ['Ordre correct', 'Contenu de chaque étape', 'Rapport + suivi'],
    },
    {
      q: 'Dresser un tableau de 3 risques avec leurs menaces et impacts.',
      pts: 3,
      model: `| Risque | Menace | Impact |
|---|---|---|
| Perte de données | panne disque, rançongiciel | arrêt de l'activité |
| Fuite d'informations | intrusion, employé malveillant | sanctions, perte de confiance |
| Indisponibilité | DoS, coupure électrique | perte de chiffre d'affaires |`,
      keys: ['3 lignes cohérentes', 'Menace ≠ impact'],
    },
  ],
  pairs: [
    ['ISO 27001', 'SMSI'],
    ['ISO 27002', 'Mesures de sécurité'],
    ['ISO 27005', 'Gestion des risques'],
    ['COBIT', 'Gouvernance du SI'],
    ['ITIL', 'Gestion des services'],
    ['EBIOS', 'Analyse de risques'],
    ['Menace', 'Cause potentielle'],
    ['Impact', 'Conséquence'],
  ],
  order: [
    { title: 'Mission d\'audit', items: ['Lettre de mission', 'Planification', 'Collecte', 'Analyse et tests', 'Rapport', 'Suivi'] },
    { title: 'Élaborer une PSSI', items: ['Définir le périmètre', 'Analyser les risques', 'Rédiger les règles', 'Diffuser et sensibiliser', 'Contrôler et mettre à jour'] },
  ],
  tf: [
    { s: 'COBIT est une méthode d\'analyse des risques.', v: false, why: 'C\'est un référentiel de gouvernance.' },
    { s: 'L\'auditeur doit garder le secret sur ce qu\'il découvre.', v: true, why: 'Confidentialité.' },
    { s: 'Une déclaration orale est plus fiable qu\'un document externe.', v: false, why: 'Les preuves documentées et externes sont plus fiables.' },
    { s: 'ISO 27001 est certifiable.', v: true, why: '' },
    { s: 'L\'auditeur corrige lui-même les failles trouvées.', v: false, why: 'Il recommande ; l\'entité corrige.' },
  ],
}
export default s
