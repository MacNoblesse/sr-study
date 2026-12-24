import type { Subject } from '../types'

const s: Subject = {
  id: 'bigdata',
  title: 'Big Data',
  short: 'Big Data',
  semester: 'S5',
  ue: 'Sécurité',
  tags: ['5V', 'Hadoop', 'HDFS', 'MapReduce', 'NoSQL', 'Spark'],
  format: 'Pas d\'épreuve IAI disponible. Format probable : définitions, questions de cours sur Hadoop, exercice MapReduce (comptage de mots), QCM.',
  patterns: [
    { src: 'Annales d\'autres universités (dossier « Ressources hors IAI »)', what: 'Définir le Big Data et les V ; architecture HDFS (NameNode, DataNode, réplication) ; rôle de YARN.' },
    { src: 'Annales d\'autres universités', what: 'Dérouler un MapReduce (WordCount) : sorties du map, shuffle, reduce.' },
    { src: 'Annales d\'autres universités', what: 'Comparer SQL et NoSQL, citer les familles NoSQL, le théorème CAP ; Spark vs MapReduce.' },
  ],
  chapters: [
    {
      id: 'intro',
      title: 'Qu\'est-ce que le Big Data ?',
      intro: 'Des données trop grosses, trop rapides ou trop variées pour les outils classiques.',
      sections: [
        {
          h: 'Les 5 V',
          body: `Le **Big Data** désigne des ensembles de données dont le traitement dépasse les capacités des bases et outils classiques. On le caractérise par les V :
- ==Volume== : téraoctets à pétaoctets.
- ==Vélocité== : données produites et traitées en continu (temps réel).
- ==Variété== : structurées (tables), semi-structurées (JSON, XML), non structurées (texte, images, vidéos).
- ==Véracité== : fiabilité et qualité des données.
- ==Valeur== : l'intérêt métier qu'on en tire.
[[schema:5v]]`,
        },
        {
          h: 'Usages et enjeux',
          body: `Usages : recommandation, détection de fraude, maintenance prédictive, analyse des réseaux sociaux, santé, villes intelligentes, analyse des logs réseau.
Enjeux de **sécurité** (raison de son UE) : confidentialité des données personnelles, anonymisation, contrôle d'accès (Kerberos, Apache Ranger), chiffrement, conformité (RGPD, loi camerounaise de 2010 sur la cybersécurité).
**Data lake** : stockage brut de toutes les données ; **data warehouse** : données structurées et nettoyées pour l'analyse.`,
        },
      ],
      keys: ['5V : volume, vélocité, variété, véracité, valeur', 'Structuré / semi / non structuré', 'Data lake brut vs warehouse structuré'],
    },
    {
      id: 'hadoop',
      title: 'Hadoop : HDFS et YARN',
      intro: 'Stocker et calculer sur une grappe de machines ordinaires.',
      sections: [
        {
          h: 'HDFS',
          body: `**HDFS** est le système de fichiers distribué de Hadoop.
- Les fichiers sont découpés en ==blocs de 128 Mo== (par défaut).
- Chaque bloc est ==répliqué 3 fois== sur des machines différentes (tolérance aux pannes).
- **NameNode** (maître) : garde les ==métadonnées== (arborescence, emplacement des blocs). Point critique, d'où le NameNode secondaire / la haute disponibilité.
- **DataNodes** (esclaves) : ==stockent les blocs== et envoient des battements de cœur (heartbeat).
- Principe : « écrire une fois, lire plusieurs fois », et ==déplacer le calcul vers les données==.
[[schema:hadoop]]`,
        },
        {
          h: 'YARN et l\'écosystème',
          body: `**YARN** gère les ressources de la grappe : **ResourceManager** (global) et **NodeManager** (par nœud) ; chaque application a son ApplicationMaster.
Écosystème :
| Outil | Rôle |
|---|---|
| Hive | requêtes SQL (HiveQL) sur Hadoop |
| Pig | langage de script de flux de données |
| HBase | base NoSQL orientée colonnes sur HDFS |
| Sqoop | import/export avec les bases SQL |
| Flume, Kafka | ingestion de flux / logs |
| Spark | calcul en mémoire |
| ZooKeeper | coordination |`,
        },
      ],
      keys: ['Blocs 128 Mo, réplication 3', 'NameNode : métadonnées ; DataNode : blocs', 'YARN : ResourceManager + NodeManager', 'Déplacer le calcul vers les données'],
    },
    {
      id: 'mapreduce',
      title: 'MapReduce et Spark',
      intro: 'Diviser le travail, puis rassembler les résultats.',
      sections: [
        {
          h: 'Les phases',
          body: `1. **Split** : les données d'entrée sont découpées.
2. **Map** : chaque morceau produit des paires ==(clé, valeur)==.
3. **Shuffle & sort** : les paires sont ==regroupées par clé== et triées.
4. **Reduce** : pour chaque clé, on agrège les valeurs.
Exemple WordCount sur « le chat le chien » :
- Map → (le,1) (chat,1) (le,1) (chien,1)
- Shuffle → le:[1,1] chat:[1] chien:[1]
- Reduce → (le,2) (chat,1) (chien,1)
Un **combiner** peut pré-agréger en sortie de map pour réduire le trafic réseau.
[[schema:mapreduce]]`,
        },
        {
          h: 'Spark',
          body: `**Apache Spark** traite les données ==en mémoire== : jusqu'à 100 fois plus rapide que MapReduce sur des traitements itératifs (machine learning).
- **RDD** : collection distribuée, immuable, tolérante aux pannes (recalculée grâce à sa lignée).
- **Transformations** paresseuses (map, filter) et **actions** qui déclenchent le calcul (count, collect).
- Modules : Spark SQL, Streaming, MLlib, GraphX.
MapReduce écrit sur disque entre chaque étape : plus lent mais adapté au traitement par lots de très gros volumes.`,
        },
      ],
      keys: ['Map → (clé, valeur) ; shuffle regroupe ; reduce agrège', 'Combiner = mini-reduce local', 'Spark : en mémoire, RDD, transformations paresseuses'],
    },
    {
      id: 'nosql',
      title: 'NoSQL et théorème CAP',
      intro: 'D\'autres modèles que les tables relationnelles.',
      sections: [
        {
          h: 'Familles NoSQL',
          body: `| Famille | Exemple | Usage |
|---|---|---|
| Clé-valeur | Redis | cache, sessions |
| Document | MongoDB | données JSON flexibles |
| Colonnes | Cassandra, HBase | gros volumes en écriture |
| Graphe | Neo4j | réseaux sociaux, relations |
SQL : schéma fixe, propriétés **ACID**, montée en charge verticale. NoSQL : schéma souple, propriétés **BASE**, ==montée en charge horizontale== (ajouter des machines).`,
        },
        {
          h: 'Théorème CAP',
          body: `Un système distribué ne peut garantir simultanément que ==deux propriétés sur trois== :
- **C**ohérence : tous les nœuds voient la même donnée.
- **D**isponibilité (Availability) : chaque requête reçoit une réponse.
- **T**olérance au partitionnement : le système fonctionne malgré une coupure réseau.
Comme les partitions arrivent toujours, on choisit en pratique **CP** (HBase, MongoDB) ou **AP** (Cassandra).`,
        },
      ],
      keys: ['4 familles : clé-valeur, document, colonnes, graphe', 'ACID vs BASE', 'CAP : 2 sur 3'],
    },
  ],
  flash: [
    ['Définir le Big Data.', 'Des données si volumineuses, rapides ou variées que les outils classiques ne suffisent plus.'],
    ['Les 5 V du Big Data ?', 'Volume, Vélocité, Variété, Véracité, Valeur.'],
    ['Exemple de donnée semi-structurée ?', 'Un fichier JSON ou XML.'],
    ['Taille de bloc HDFS par défaut ?', '128 Mo.'],
    ['Facteur de réplication HDFS par défaut ?', '3.'],
    ['Rôle du NameNode ?', 'Stocker les métadonnées : arborescence et emplacement des blocs.'],
    ['Rôle d\'un DataNode ?', 'Stocker les blocs de données et signaler son état au NameNode.'],
    ['Rôle de YARN ?', 'Gérer les ressources de la grappe et planifier les tâches.'],
    ['Les phases de MapReduce ?', 'Split, Map, Shuffle & sort, Reduce.'],
    ['Que produit la phase Map ?', 'Des paires (clé, valeur).'],
    ['Que fait le shuffle ?', 'Regroupe et trie les paires par clé avant le reduce.'],
    ['Rôle d\'un combiner ?', 'Pré-agréger localement les sorties du map pour réduire le trafic.'],
    ['Pourquoi Spark est-il plus rapide ?', 'Il garde les données en mémoire entre les étapes.'],
    ['Qu\'est-ce qu\'un RDD ?', 'Une collection distribuée, immuable et tolérante aux pannes dans Spark.'],
    ['Rôle de Hive ?', 'Interroger les données Hadoop en SQL (HiveQL).'],
    ['Rôle de Sqoop ?', 'Transférer des données entre Hadoop et les bases relationnelles.'],
    ['Les 4 familles NoSQL ?', 'Clé-valeur, document, colonnes, graphe.'],
    ['Énoncé du théorème CAP ?', 'Un système distribué ne garantit que 2 propriétés parmi cohérence, disponibilité, tolérance au partitionnement.'],
    ['ACID vs BASE ?', 'ACID : transactions strictes (SQL). BASE : disponibilité et cohérence à terme (NoSQL).'],
    ['Data lake vs data warehouse ?', 'Lake : données brutes de tous formats. Warehouse : données structurées et nettoyées.'],
  ],
  qcm: [
    { q: 'Quel composant HDFS stocke les métadonnées ?', o: ['DataNode', 'NameNode', 'NodeManager', 'JobTracker'], a: 1, e: '' },
    { q: 'Facteur de réplication par défaut de HDFS :', o: ['1', '2', '3', '5'], a: 2, e: '' },
    { q: 'La phase qui regroupe les valeurs par clé :', o: ['Map', 'Shuffle', 'Split', 'Combine'], a: 1, e: '' },
    { q: 'MongoDB est une base :', o: ['clé-valeur', 'documents', 'graphe', 'relationnelle'], a: 1, e: '' },
    { q: 'Neo4j est adapté :', o: ['aux caches', 'aux relations entre entités', 'aux séries temporelles', 'au stockage de fichiers'], a: 1, e: 'Base graphe.' },
    { q: 'Le V qui désigne la qualité des données :', o: ['Volume', 'Vélocité', 'Véracité', 'Variété'], a: 2, e: '' },
    { q: 'Spark se distingue de MapReduce par :', o: ['le stockage sur bande', 'le calcul en mémoire', 'l\'absence de distribution', 'le langage COBOL'], a: 1, e: '' },
    { q: 'Le théorème CAP impose de choisir :', o: ['1 propriété sur 3', '2 propriétés sur 3', '3 propriétés', 'aucune'], a: 1, e: '' },
    { q: 'Outil pour importer une base MySQL dans HDFS :', o: ['Pig', 'Sqoop', 'ZooKeeper', 'Hive'], a: 1, e: '' },
    { q: 'Dans WordCount, la sortie du reduce pour « le le chat » contient :', o: ['(le,1)', '(le,2)', '(chat,2)', '(le,[1,1])'], a: 1, e: '[1,1] est l\'entrée du reduce.' },
    { q: 'Montée en charge typique des bases NoSQL :', o: ['verticale', 'horizontale', 'aucune', 'manuelle'], a: 1, e: 'On ajoute des nœuds.' },
  ],
  open: [
    {
      q: 'Dérouler l\'algorithme WordCount (MapReduce) sur deux blocs : « réseau sécurité réseau » et « sécurité données ».',
      pts: 4,
      model: `**Map** (bloc 1) : (réseau,1) (sécurité,1) (réseau,1) ; (bloc 2) : (sécurité,1) (données,1).
**Shuffle & sort** : données:[1] · réseau:[1,1] · sécurité:[1,1].
**Reduce** : (données,1) (réseau,2) (sécurité,2).
Avec un combiner, le bloc 1 enverrait directement (réseau,2) (sécurité,1).`,
      keys: ['Paires du map', 'Regroupement par clé', 'Somme du reduce'],
    },
    {
      q: 'Décrire l\'architecture de HDFS.',
      pts: 4,
      model: `- Architecture maître/esclaves.
- Le **NameNode** garde l'arborescence et la carte des blocs ; il ne stocke pas les données.
- Les **DataNodes** stockent les blocs (128 Mo) et envoient des heartbeats.
- Chaque bloc est répliqué 3 fois sur des nœuds (et racks) différents : si un DataNode tombe, les blocs sont recopiés ailleurs.
- Le client demande au NameNode où sont les blocs puis lit directement sur les DataNodes.`,
      keys: ['Maître/esclaves', 'NameNode métadonnées', 'DataNodes blocs', 'Réplication', 'Lecture directe'],
    },
  ],
  pairs: [
    ['NameNode', 'Métadonnées'],
    ['DataNode', 'Stocke les blocs'],
    ['YARN', 'Gestion des ressources'],
    ['Hive', 'SQL sur Hadoop'],
    ['Redis', 'Clé-valeur'],
    ['Cassandra', 'Orientée colonnes'],
    ['Spark', 'Calcul en mémoire'],
    ['Vélocité', 'Flux en temps réel'],
  ],
  order: [
    { title: 'Un job MapReduce', items: ['Split', 'Map', 'Combine (optionnel)', 'Shuffle & sort', 'Reduce', 'Écriture du résultat'] },
  ],
  tf: [
    { s: 'Le NameNode stocke les blocs de données.', v: false, why: 'Seulement les métadonnées.' },
    { s: 'Une vidéo est une donnée non structurée.', v: true, why: '' },
    { s: 'Les transformations Spark sont exécutées immédiatement.', v: false, why: 'Elles sont paresseuses : seule une action déclenche le calcul.' },
    { s: 'HBase est une base NoSQL orientée colonnes.', v: true, why: '' },
    { s: 'Hadoop déplace les données vers le calcul.', v: false, why: 'C\'est l\'inverse : le calcul va vers les données.' },
  ],
}
export default s
