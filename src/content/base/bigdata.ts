import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-pipeline',
      title: 'La chaîne de traitement des données',
      intro: 'De la donnée brute au tableau de bord.',
      sections: [
        {
          h: 'Les étapes',
          body: `1. ==Collecte / ingestion== : capteurs, journaux, bases, réseaux sociaux (Kafka, Flume, Sqoop).
2. ==Stockage== : HDFS, base NoSQL, stockage objet (S3).
3. ==Préparation== : nettoyer (doublons, valeurs manquantes), transformer, enrichir.
4. ==Analyse== : requêtes, statistiques, apprentissage automatique.
5. ==Visualisation== : tableaux de bord (Power BI, Tableau, Kibana, Grafana).
**ETL** (Extract, Transform, Load) transforme avant de charger : c'est l'approche de l'entrepôt de données. **ELT** charge d'abord puis transforme : c'est l'approche du lac de données.`,
        },
        {
          h: 'Batch, streaming et architecture lambda',
          body: `| Mode | Principe | Outils | Exemple |
|---|---|---|---|
| ==Batch== (par lots) | traiter un gros volume ==après coup== | MapReduce, Spark | rapport des ventes du mois |
| ==Streaming== (flux) | traiter ==au fil de l'eau==, en quasi temps réel | Spark Streaming, Flink, Kafka Streams | détection de fraude bancaire |
L'==architecture lambda== combine une couche batch (précise, lente), une couche vitesse (temps réel) et une couche de service qui fusionne les deux. L'==architecture kappa== n'utilise que le flux.`,
        },
        {
          h: 'Entrepôt de données et OLAP',
          body: `Un ==entrepôt de données== (data warehouse) est orienté sujet, intégré, historisé et non volatil (on ne modifie pas, on ajoute).
- **OLTP** : les bases des applications, beaucoup de petites transactions.
- ==OLAP== : l'analyse, de grosses requêtes en lecture.
Modélisation en ==étoile== : une **table de faits** (les mesures : montant, quantité) au centre, entourée de **tables de dimensions** (temps, produit, client, magasin). Le **flocon** normalise les dimensions.`,
        },
      ],
      keys: ['Collecte, stockage, préparation, analyse, visualisation', 'ETL (warehouse) vs ELT (lake)', 'Batch après coup, streaming en temps réel', 'Lambda = batch + vitesse + service', 'Schéma en étoile : faits + dimensions'],
      kind: 'base',
    },
    {
      id: 'b-ml',
      title: 'Analyse et apprentissage automatique',
      intro: 'Ce qu\'on fait des données une fois stockées.',
      sections: [
        {
          h: 'Les quatre types d\'analyse',
          body: `- ==Descriptive== : que s'est-il passé ? (chiffre d'affaires par mois)
- ==Diagnostique== : pourquoi ?
- ==Prédictive== : que va-t-il se passer ? (prévision des ventes)
- ==Prescriptive== : que faut-il faire ? (recommandation d'action)`,
        },
        {
          h: 'L\'apprentissage automatique',
          body: `| Type | Données | Tâches | Exemples d'algorithmes |
|---|---|---|---|
| ==Supervisé== | ==étiquetées== (on connaît la réponse) | classification, régression | arbre de décision, régression linéaire, k-NN |
| ==Non supervisé== | non étiquetées | regroupement (clustering) | ==k-means== |
| Par renforcement | récompenses et punitions | jeux, robots | Q-learning |
- **Classification** : prédire une catégorie (spam ou non).
- **Régression** : prédire un nombre (prix d'une maison).
On sépare les données en jeu d'==entraînement== et jeu de ==test== pour éviter le **surapprentissage** (le modèle apprend par cœur et généralise mal).
Bibliothèques : Spark MLlib, scikit-learn, TensorFlow.`,
        },
      ],
      keys: ['Descriptive, diagnostique, prédictive, prescriptive', 'Supervisé : données étiquetées', 'Classification = catégorie ; régression = nombre', 'k-means = clustering non supervisé', 'Entraînement / test contre le surapprentissage'],
      kind: 'base',
    },
  ],
  flash: [
    ['Les cinq étapes d\'une chaîne Big Data ?', 'Collecte, stockage, préparation, analyse, visualisation.'],
    ['Différence ETL / ELT ?', 'ETL transforme avant de charger (entrepôt) ; ELT charge puis transforme (lac de données).'],
    ['Différence batch / streaming ?', 'Batch : gros lots traités après coup. Streaming : flux traité en temps réel.'],
    ['Qu\'est-ce que l\'architecture lambda ?', 'Une couche batch, une couche temps réel et une couche de service qui fusionne les résultats.'],
    ['OLTP ou OLAP pour l\'analyse ?', 'OLAP.'],
    ['Que contient la table de faits ?', 'Les mesures (montant, quantité) et les clés des dimensions.'],
    ['Analyse prédictive ?', 'Prévoir ce qui va se passer à partir des données passées.'],
    ['Apprentissage supervisé ?', 'Apprendre à partir de données étiquetées (dont on connaît la réponse).'],
    ['Classification ou régression pour prédire un prix ?', 'Régression.'],
    ['Type d\'apprentissage de k-means ?', 'Non supervisé (clustering).'],
    ['Qu\'est-ce que le surapprentissage ?', 'Le modèle apprend les données d\'entraînement par cœur et prédit mal les nouvelles.'],
  ],
  qcm: [
    { q: 'La détection de fraude à la carte bancaire demande un traitement :', o: ['batch', 'streaming', 'OLTP', 'ETL mensuel'], a: 1, e: 'Il faut réagir pendant la transaction.' },
    { q: 'Outil de visualisation :', o: ['HDFS', 'Kafka', 'Power BI', 'YARN'], a: 2, e: '' },
    { q: 'Prédire si un courriel est un spam est une tâche de :', o: ['régression', 'classification', 'clustering', 'renforcement'], a: 1, e: '' },
    { q: 'Dans un schéma en étoile, « Produit » est :', o: ['une table de faits', 'une dimension', 'une mesure', 'un index'], a: 1, e: '' },
    { q: 'L\'analyse qui répond à « que faut-il faire ? » :', o: ['descriptive', 'diagnostique', 'prédictive', 'prescriptive'], a: 3, e: '' },
  ],
  tf: [
    { s: 'Un entrepôt de données est volatil.', v: false, why: 'Il est non volatil : on ajoute, on ne modifie pas.' },
    { s: 'k-means a besoin de données étiquetées.', v: false, why: 'C\'est un algorithme non supervisé.' },
  ],
  pairs: [['Batch', 'Rapport mensuel'], ['Streaming', 'Temps réel'], ['k-means', 'Clustering'], ['Régression', 'Prédire un nombre']],
}
export default b
