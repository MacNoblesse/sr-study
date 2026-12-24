import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-technique',
      title: 'L\'audit technique : tests et outils',
      intro: 'Vérifier la sécurité en pratique, pas seulement sur papier.',
      sections: [
        {
          h: 'Les types de tests',
          body: `- ==Scan de vulnérabilités== : un outil compare les versions et configurations à une base de failles connues (CVE). Automatique, large, mais peu profond.
- ==Test d'intrusion== (pentest) : un expert ==exploite réellement== les failles pour mesurer l'impact.
- Selon l'information donnée à l'auditeur : ==boîte noire== (rien, comme un pirate externe), ==boîte grise== (un compte utilisateur), ==boîte blanche== (tout : schémas, code, configurations).
- **Audit de configuration** : comparer les réglages aux bonnes pratiques (guides CIS, ANSSI).
- **Audit de code** : relire le code source d'une application.
Un test d'intrusion exige toujours une ==autorisation écrite== et un périmètre défini.`,
        },
        {
          h: 'Les phases d\'un test d\'intrusion',
          body: `1. **Reconnaissance** : collecter des informations publiques (whois, DNS).
2. **Scan** : découvrir les machines, ports et services.
3. **Exploitation** : utiliser une faille.
4. **Élévation de privilèges** et maintien de l'accès.
5. **Rapport** : failles, preuves, niveau de risque, recommandations.`,
        },
        {
          h: 'Les outils',
          body: `| Outil | Usage |
|---|---|
| ==Nmap== | découverte des hôtes et ports ouverts |
| ==Nessus==, OpenVAS | scan de vulnérabilités |
| ==Metasploit== | exploitation |
| ==Wireshark== | capture et analyse de trafic |
| Burp Suite, OWASP ZAP | tests d'applications web |
| John the Ripper, Hashcat | robustesse des mots de passe |
La distribution ==Kali Linux== regroupe ces outils.`,
        },
      ],
      keys: ['Scan de vulnérabilités ≠ test d\'intrusion', 'Boîte noire, grise, blanche', 'Autorisation écrite obligatoire', 'Nmap, Nessus, Metasploit, Wireshark', 'Rapport : preuves + risques + recommandations'],
      kind: 'base',
    },
    {
      id: 'b-continuite',
      title: 'Continuité : PCA, PRA, RTO, RPO',
      intro: 'Ce que l\'auditeur vérifie pour qu\'un sinistre ne tue pas l\'entreprise.',
      sections: [
        {
          h: 'PCA et PRA',
          body: `- ==PCA== (plan de continuité d'activité) : continuer à travailler ==pendant== l'incident, souvent en mode dégradé (site de secours actif, redondance).
- ==PRA== (plan de reprise d'activité) : ==redémarrer== les systèmes ==après== un sinistre (restauration des sauvegardes, site de secours).
Le **BIA** (analyse d'impact sur l'activité) identifie les processus critiques et le temps d'arrêt tolérable.`,
        },
        {
          h: 'Les deux indicateurs',
          body: `- ==RTO== (Recovery Time Objective) : la ==durée maximale d'interruption== acceptable. « Le service doit revenir en 4 h. »
- ==RPO== (Recovery Point Objective) : la ==perte de données maximale== acceptable, mesurée en temps. « On accepte de perdre 1 h de saisie » : il faut donc une sauvegarde au moins toutes les heures.
Plus le RTO et le RPO sont petits, plus la solution coûte cher.
Sites de secours : ==chaud== (prêt, quelques minutes), **tiède** (matériel installé, données à restaurer), ==froid== (locaux vides, plusieurs jours).`,
        },
        {
          h: 'Ce qu\'on vérifie',
          body: `- Le plan existe-t-il, est-il à jour et connu des équipes ?
- Les sauvegardes sont-elles ==testées== (restauration réelle) ?
- Des ==exercices== de reprise sont-ils faits chaque année ?
- Les rôles et la chaîne d'alerte sont-ils définis ?`,
        },
      ],
      keys: ['PCA pendant, PRA après', 'RTO = durée d\'arrêt max', 'RPO = perte de données max', 'Site chaud, tiède, froid', 'Tester les sauvegardes et faire des exercices'],
      kind: 'base',
    },
  ],
  flash: [
    ['Différence scan de vulnérabilités / test d\'intrusion ?', 'Le scan détecte automatiquement les failles connues ; le test d\'intrusion les exploite pour mesurer l\'impact.'],
    ['Qu\'est-ce qu\'un test en boîte noire ?', 'L\'auditeur ne reçoit aucune information, comme un attaquant externe.'],
    ['Que faut-il avant tout test d\'intrusion ?', 'Une autorisation écrite et un périmètre défini.'],
    ['Rôle de Nmap ?', 'Découvrir les hôtes, les ports ouverts et les services.'],
    ['Rôle de Nessus ?', 'Scanner les vulnérabilités.'],
    ['Différence PCA / PRA ?', 'PCA : continuer pendant l\'incident. PRA : redémarrer après le sinistre.'],
    ['Que mesure le RTO ?', 'La durée maximale d\'interruption acceptable.'],
    ['Que mesure le RPO ?', 'La perte de données maximale acceptable (en temps).'],
    ['RPO de 1 h : que faut-il ?', 'Une sauvegarde ou une réplication au moins toutes les heures.'],
    ['Qu\'est-ce qu\'un site de secours chaud ?', 'Un site prêt à prendre le relais en quelques minutes.'],
  ],
  qcm: [
    { q: 'L\'auditeur reçoit un compte utilisateur standard : c\'est un test en boîte :', o: ['noire', 'grise', 'blanche', 'rouge'], a: 1, e: '' },
    { q: 'L\'outil d\'exploitation de failles le plus connu :', o: ['Nmap', 'Metasploit', 'Wireshark', 'Nessus'], a: 1, e: '' },
    { q: '« Le service doit revenir en 2 h » définit :', o: ['le RPO', 'le RTO', 'le BIA', 'le SLA'], a: 1, e: '' },
    { q: 'Le plan qui redémarre les systèmes après un incendie :', o: ['PCA', 'PRA', 'PSSI', 'BIA'], a: 1, e: '' },
    { q: 'Le site de secours le moins cher :', o: ['chaud', 'tiède', 'froid', 'miroir'], a: 2, e: '' },
  ],
  tf: [
    { s: 'Un scan de vulnérabilités exploite les failles.', v: false, why: 'Il les détecte seulement.' },
    { s: 'Une sauvegarde jamais restaurée peut être inutilisable.', v: true, why: 'D\'où les tests de restauration.' },
  ],
  pairs: [['RTO', 'Durée d\'arrêt'], ['RPO', 'Perte de données'], ['Nmap', 'Ports ouverts'], ['Boîte blanche', 'Tout est fourni']],
}
export default b
