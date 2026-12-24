import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-formes',
      title: 'Les formes juridiques (OHADA)',
      intro: 'Choisir la structure de son entreprise.',
      sections: [
        {
          h: 'Entreprise individuelle ou société',
          body: `- ==Entreprise individuelle== (Ets) : une seule personne, ==pas de personnalité morale distincte==. Formalités simples, mais l'entrepreneur répond des dettes ==sur tous ses biens personnels==.
- ==Société== : une personne morale distincte des associés, avec son nom, son siège, son patrimoine. Elle naît de son ==immatriculation au RCCM== (Registre du commerce et du crédit mobilier).
Le droit des sociétés au Cameroun est celui de l'==OHADA== (Acte uniforme sur les sociétés commerciales et le GIE).`,
        },
        {
          h: 'Les principales sociétés',
          body: `| Forme | Associés | Capital minimum (Acte uniforme) | Responsabilité | Dirigeant |
|---|---|---|---|---|
| ==SARL== | 1 ou plus | 1 000 000 FCFA (les États peuvent le fixer autrement) | ==limitée aux apports== | gérant |
| ==SA== | 1 ou plus | ==10 000 000 FCFA== | limitée aux apports | conseil d'administration ou administrateur général |
| ==SAS== | 1 ou plus | fixé librement par les statuts | limitée aux apports | président |
| ==SNC== | 2 ou plus, tous commerçants | aucun | ==indéfinie et solidaire== | gérant |
| SCS | commandités + commanditaires | aucun | commandités : indéfinie ; commanditaires : limitée | gérant |
Le ==GIE== (groupement d'intérêt économique) aide ses membres à développer leur activité, sans but de profit propre.
La SARL convient bien à une petite entreprise ; la SA aux grands projets qui font appel à des investisseurs.`,
        },
      ],
      keys: ['EI : pas de personnalité morale, responsabilité illimitée', 'Société créée par l\'immatriculation au RCCM', 'SARL : gérant, responsabilité limitée', 'SA : 10 000 000 FCFA', 'SNC : indéfinie et solidaire'],
      kind: 'base',
    },
    {
      id: 'b-strategie',
      title: 'Analyse stratégique et marketing',
      intro: 'Les outils pour étudier son marché et vendre.',
      sections: [
        {
          h: 'Analyser l\'environnement',
          body: `- ==PESTEL== : facteurs externes **P**olitiques, **É**conomiques, **S**ocioculturels, **T**echnologiques, **E**nvironnementaux (écologiques), **L**égaux.
- ==SWOT== (en français ==FFOM==) :
| | Positif | Négatif |
|---|---|---|
| **Interne** (l'entreprise) | ==Forces== | ==Faiblesses== |
| **Externe** (l'environnement) | ==Opportunités== | ==Menaces== |
Exemple pour une start-up de maintenance informatique à Douala : force = techniciens qualifiés ; faiblesse = peu de capital ; opportunité = PME qui s'informatisent ; menace = concurrence informelle.
- **Les 5 forces de Porter** : concurrents, nouveaux entrants, produits de substitution, pouvoir des clients, pouvoir des fournisseurs.`,
        },
        {
          h: 'Le marketing',
          body: `Démarche : ==segmenter== le marché (groupes de clients homogènes), ==cibler== un ou plusieurs segments, se ==positionner== (l'image voulue face aux concurrents).
Le ==marketing mix (4P)== :
- ==Produit== : caractéristiques, qualité, marque, emballage, services.
- ==Prix== : coût, concurrence, ce que le client accepte de payer.
- ==Place== (distribution) : où et comment le client achète.
- ==Promotion== (communication) : publicité, réseaux sociaux, promotions, relations publiques.`,
        },
      ],
      keys: ['PESTEL : environnement externe', 'SWOT : forces/faiblesses internes, opportunités/menaces externes', '5 forces de Porter', 'Segmenter, cibler, positionner', '4P : produit, prix, place, promotion'],
      kind: 'base',
    },
  ],
  flash: [
    ['L\'entreprise individuelle a-t-elle la personnalité morale ?', 'Non : l\'entrepreneur et l\'entreprise ne font qu\'un.'],
    ['Quand une société acquiert-elle la personnalité morale ?', 'À son immatriculation au RCCM.'],
    ['Que signifie RCCM ?', 'Registre du commerce et du crédit mobilier.'],
    ['Responsabilité des associés d\'une SARL ?', 'Limitée à leurs apports.'],
    ['Capital minimum d\'une SA (OHADA) ?', '10 000 000 FCFA.'],
    ['Qui dirige une SARL ?', 'Un ou plusieurs gérants.'],
    ['Responsabilité des associés d\'une SNC ?', 'Indéfinie et solidaire.'],
    ['Que signifie PESTEL ?', 'Politique, économique, socioculturel, technologique, environnemental, légal.'],
    ['Les éléments internes du SWOT ?', 'Forces et faiblesses.'],
    ['Les éléments externes du SWOT ?', 'Opportunités et menaces.'],
    ['Les 4P du marketing mix ?', 'Produit, prix, place (distribution), promotion (communication).'],
    ['Segmenter, cibler, … ?', 'Positionner.'],
  ],
  qcm: [
    { q: 'La forme où les associés répondent des dettes sur tous leurs biens :', o: ['SARL', 'SA', 'SNC', 'SAS'], a: 2, e: 'Responsabilité indéfinie et solidaire.' },
    { q: 'Dans un SWOT, « un nouveau concurrent arrive sur le marché » est :', o: ['une force', 'une faiblesse', 'une opportunité', 'une menace'], a: 3, e: 'Facteur externe négatif.' },
    { q: 'La publicité sur Facebook relève du P :', o: ['produit', 'prix', 'place', 'promotion'], a: 3, e: '' },
    { q: 'La société dont le capital est fixé librement par les statuts :', o: ['SA', 'SAS', 'SNC', 'GIE'], a: 1, e: '' },
    { q: 'Une nouvelle loi fiscale est un facteur PESTEL :', o: ['social', 'technologique', 'légal', 'environnemental'], a: 2, e: '' },
  ],
  tf: [
    { s: 'Une SARL peut avoir un seul associé.', v: true, why: 'SARL unipersonnelle.' },
    { s: 'Les forces et faiblesses concernent l\'environnement externe.', v: false, why: 'Elles sont internes à l\'entreprise.' },
  ],
  pairs: [['SARL', 'Gérant'], ['SAS', 'Président'], ['SWOT', 'FFOM'], ['Place', 'Distribution']],
}
export default b
