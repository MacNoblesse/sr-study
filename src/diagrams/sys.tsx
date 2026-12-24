import { Box, Fig, Line, Svg, Txt } from './kit'

// Systèmes : processus, mémoire, Big Data, Windows Server, audit, multimédia, entreprise.

export function ProcessStates() {
  return (
    <Fig cap="États d'un processus. Arrivée d'un caractère clavier attendu → transition bloqué → prêt.">
      <Svg w={640} h={230} label="États d'un processus">
        <Box x={20} y={90} w={100} h={44} t="Nouveau" tone="n" />
        <Box x={180} y={90} w={100} h={44} t="Prêt" tone="b" />
        <Box x={360} y={90} w={100} h={44} t="Élu (actif)" tone="h" />
        <Box x={520} y={90} w={100} h={44} t="Terminé" tone="n" />
        <Box x={270} y={180} w={100} h={40} t="Bloqué" tone="e" />
        <Line x1={120} y1={112} x2={180} y2={112} />
        <Line x1={280} y1={102} x2={360} y2={102} />
        <Txt x={320} y={92} t="ordonnanceur" />
        <Line x1={360} y1={124} x2={280} y2={124} />
        <Txt x={320} y={140} t="préemption" />
        <Line x1={460} y1={112} x2={520} y2={112} />
        <Line x1={400} y1={134} x2={360} y2={190} />
        <Txt x={420} y={172} t="attente E/S" a="start" />
        <Line x1={270} y1={195} x2={230} y2={134} />
        <Txt x={200} y={172} t="E/S finie" a="end" />
      </Svg>
    </Fig>
  )
}

export function Paging() {
  return (
    <Fig cap="Pagination : l'adresse virtuelle = (n° de page, déplacement). La table des pages, lue par la MMU, donne le cadre en mémoire physique.">
      <Svg w={640} h={230} label="Traduction d'adresse paginée">
        <Box x={20} y={30} w={90} h={40} t="page p" tone="a" r={4} />
        <Box x={110} y={30} w={110} h={40} t="déplacement d" tone="b" r={4} />
        <Txt x={120} y={20} t="adresse virtuelle" />
        <rect x={270} y={20} width={140} height={190} rx={6} className="d-box d-n" />
        <Txt x={340} y={14} t="table des pages" />
        {['0 → 3 ✓', '1 → – ✗', '2 → 0 ✓', 'p → c ✓', '…'].map((t, i) => (
          <Txt key={t} x={340} y={50 + i * 34} t={t} cls={i === 3 ? 'd-t' : 'd-s'} s={13} />
        ))}
        <Box x={460} y={110} w={80} h={40} t="cadre c" tone="h" r={4} />
        <Box x={540} y={110} w={90} h={40} t="d" tone="b" r={4} />
        <Txt x={545} y={100} t="adresse physique" />
        <Line x1={65} y1={70} x2={270} y2={150} />
        <Line x1={410} y1={150} x2={460} y2={130} />
        <Txt x={340} y={226} t="bit de présence = 0 → défaut de page (le SE charge la page)" />
      </Svg>
    </Fig>
  )
}

export function ForkTree() {
  return (
    <Fig cap="fork() duplique le processus : il renvoie 0 au fils, le PID du fils au père. Le père doit faire wait() pour éviter les zombies.">
      <Svg w={640} h={200} label="Arbre de processus fork">
        <Box x={260} y={20} w={120} h={44} t="Père" sub="PID 100" tone="h" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={100 + i * 170} y={130} w={120} h={44} t={`Fils ${i + 1}`} sub={`PID ${101 + i}`} tone="b" />
            <Line x1={320} y1={64} x2={160 + i * 170} y2={130} />
          </g>
        ))}
        <Txt x={320} y={100} t="fork() en boucle dans le père seulement → n fils" />
      </Svg>
    </Fig>
  )
}

export function SocketFlow() {
  return (
    <Fig cap="Communication TCP par sockets : le serveur écoute, le client se connecte, puis échange avec send/recv.">
      <Svg w={640} h={280} label="Sockets TCP">
        <Txt x={160} y={20} t="Serveur" cls="d-t" s={14} />
        <Txt x={480} y={20} t="Client" cls="d-t" s={14} />
        {['socket()', 'bind()', 'listen()', 'accept()', 'recv()/send()', 'close()'].map((t, i) => (
          <Box key={t} x={90} y={34 + i * 40} w={140} h={30} t={t} tone={i === 3 ? 'h' : 'b'} r={6} fs={13} />
        ))}
        {['socket()', 'connect()', 'send()/recv()', 'close()'].map((t, i) => (
          <Box key={t} x={410} y={34 + [0, 3, 4, 5][i] * 40} w={140} h={30} t={t} tone={i === 1 ? 'h' : 'a'} r={6} fs={13} />
        ))}
        <Line x1={410} y1={169} x2={230} y2={169} />
        <Txt x={320} y={162} t="SYN / connexion" />
        <Line x1={230} y1={209} x2={410} y2={209} both />
      </Svg>
    </Fig>
  )
}

export function Hadoop() {
  return (
    <Fig cap="Hadoop : HDFS stocke (blocs répliqués 3 fois), YARN alloue les ressources, MapReduce ou Spark calculent.">
      <Svg w={640} h={260} label="Architecture Hadoop">
        <Box x={20} y={20} w={600} h={44} t="Outils : Hive (SQL) · Pig · HBase (NoSQL) · Sqoop · Flume · Kafka" tone="n" fs={13} />
        <Box x={20} y={76} w={290} h={44} t="MapReduce" sub="batch, disque" tone="b" />
        <Box x={330} y={76} w={290} h={44} t="Spark" sub="en mémoire, 10-100× plus rapide" tone="h" />
        <Box x={20} y={132} w={600} h={44} t="YARN : ResourceManager + NodeManager" tone="c" />
        <Box x={20} y={188} w={160} h={56} t="NameNode" sub="métadonnées" tone="a" />
        {[0, 1, 2].map((i) => (
          <Box key={i} x={200 + i * 142} y={188} w={130} h={56} t={`DataNode ${i + 1}`} sub="blocs 128 Mo" tone="b" />
        ))}
      </Svg>
    </Fig>
  )
}

export function MapReduce() {
  return (
    <Fig cap="MapReduce (comptage de mots) : Map émet (mot, 1), le Shuffle regroupe par clé, Reduce additionne.">
      <Svg w={640} h={210} label="Flux MapReduce">
        <Box x={10} y={80} w={100} h={50} t="Entrée" sub="fichier HDFS" tone="n" />
        <Box x={140} y={30} w={100} h={44} t="Map 1" sub="(le,1)(chat,1)" tone="b" fs={13} />
        <Box x={140} y={135} w={100} h={44} t="Map 2" sub="(le,1)(chien,1)" tone="b" fs={13} />
        <Box x={270} y={80} w={100} h={50} t="Shuffle" sub="tri par clé" tone="h" />
        <Box x={400} y={30} w={100} h={44} t="Reduce" sub="le → 2" tone="c" fs={13} />
        <Box x={400} y={135} w={100} h={44} t="Reduce" sub="chat→1 chien→1" tone="c" fs={13} />
        <Box x={530} y={80} w={100} h={50} t="Sortie" sub="HDFS" tone="n" />
        <Line x1={110} y1={100} x2={140} y2={55} />
        <Line x1={110} y1={110} x2={140} y2={155} />
        <Line x1={240} y1={52} x2={270} y2={95} />
        <Line x1={240} y1={157} x2={270} y2={115} />
        <Line x1={370} y1={95} x2={400} y2={52} />
        <Line x1={370} y1={115} x2={400} y2={157} />
        <Line x1={500} y1={52} x2={530} y2={95} />
        <Line x1={500} y1={157} x2={530} y2={115} />
      </Svg>
    </Fig>
  )
}

export function FiveV() {
  return (
    <Fig cap="Les « 5 V » du Big Data : ce qui distingue le Big Data d'une base de données classique.">
      <Svg w={640} h={150} label="5 V du Big Data">
        {([
          ['Volume', 'To → Po'], ['Vélocité', 'temps réel'], ['Variété', 'structuré ou non'], ['Véracité', 'fiabilité'], ['Valeur', 'utilité métier'],
        ] as const).map(([t, s], i) => (
          <Box key={t} x={10 + i * 126} y={40} w={116} h={70} t={t} sub={s} tone={(['a', 'b', 'c', 'd', 'h'] as const)[i]} />
        ))}
      </Svg>
    </Fig>
  )
}

export function Dora() {
  return (
    <Fig cap="DHCP en 4 messages : DORA (Discover, Offer, Request, Ack). Ports UDP 67 (serveur) et 68 (client).">
      <Svg w={640} h={230} label="DHCP DORA">
        <Box x={40} y={20} w={150} h={40} t="Client" tone="b" />
        <Box x={450} y={20} w={150} h={40} t="Serveur DHCP" tone="c" />
        <rect x={113} y={60} width={4} height={160} className="d-box d-n" />
        <rect x={523} y={60} width={4} height={160} className="d-box d-n" />
        <Line x1={117} y1={85} x2={523} y2={85} />
        <Txt x={320} y={78} t="1. DISCOVER (broadcast)" cls="d-t" />
        <Line x1={523} y1={125} x2={117} y2={125} />
        <Txt x={320} y={118} t="2. OFFER (proposition d'IP)" cls="d-t" />
        <Line x1={117} y1={165} x2={523} y2={165} />
        <Txt x={320} y={158} t="3. REQUEST (j'accepte)" cls="d-t" />
        <Line x1={523} y1={205} x2={117} y2={205} />
        <Txt x={320} y={198} t="4. ACK (bail confirmé)" cls="d-t" />
      </Svg>
    </Fig>
  )
}

export function AdForest() {
  return (
    <Fig cap="Active Directory : une forêt contient un ou plusieurs arbres ; un arbre = domaines partageant un espace de noms contigu.">
      <Svg w={640} h={240} label="Forêt et arbres AD">
        <rect x={10} y={10} width={620} height={220} rx={16} className="d-box d-n" style={{ fillOpacity: 0.4 }} />
        <Txt x={30} y={34} t="Forêt" a="start" cls="d-t" s={14} />
        <Box x={80} y={50} w={180} h={40} t="iai.cm" tone="a" />
        <Box x={40} y={150} w={120} h={40} t="sr.iai.cm" tone="b" fs={13} />
        <Box x={180} y={150} w={120} h={40} t="gl.iai.cm" tone="b" fs={13} />
        <Line x1={170} y1={90} x2={100} y2={150} />
        <Line x1={170} y1={90} x2={240} y2={150} />
        <Txt x={170} y={215} t="Arbre 1" />
        <Box x={380} y={50} w={180} h={40} t="esoft.local" tone="c" />
        <Box x={410} y={150} w={120} h={40} t="ydé.esoft.local" tone="d" fs={12} />
        <Line x1={470} y1={90} x2={470} y2={150} />
        <Txt x={470} y={215} t="Arbre 2" />
        <Line x1={260} y1={70} x2={380} y2={70} both dash />
        <Txt x={320} y={62} t="approbation" />
      </Svg>
    </Fig>
  )
}

export function DnsResolution() {
  return (
    <Fig cap="Résolution DNS : le client fait une requête récursive à son serveur, qui interroge itérativement la racine, le TLD puis le serveur faisant autorité.">
      <Svg w={640} h={220} label="Résolution DNS">
        <Box x={20} y={90} w={100} h={44} t="Client" tone="b" />
        <Box x={170} y={90} w={130} h={44} t="DNS local" sub="résolveur" tone="h" />
        <Box x={400} y={10} w={200} h={40} t="Racine « . »" tone="n" />
        <Box x={400} y={92} w={200} h={40} t="TLD « .cm »" tone="n" />
        <Box x={400} y={174} w={200} h={40} t="Autorité iai.cm" tone="c" />
        <Line x1={120} y1={112} x2={170} y2={112} both />
        <Txt x={145} y={150} t="récursif" />
        <Line x1={300} y1={100} x2={400} y2={30} both />
        <Line x1={300} y1={112} x2={400} y2={112} both />
        <Line x1={300} y1={124} x2={400} y2={194} both />
        <Txt x={350} y={160} t="itératif" />
      </Svg>
    </Fig>
  )
}

export function AuditSteps() {
  const s = ['Lettre de mission', 'Planification', 'Collecte & entretiens', 'Tests & analyse', 'Rapport', 'Suivi des recommandations']
  return (
    <Fig cap="Démarche d'audit informatique : de l'acceptation de la mission au suivi des recommandations.">
      <Svg w={640} h={130} label="Étapes de l'audit">
        {s.map((t, i) => (
          <g key={t}>
            <Box x={8 + i * 105} y={36} w={96} h={56} t={String(i + 1)} sub={t} tone={i === 4 ? 'h' : 'a'} fs={16} />
            {i < s.length - 1 && <Line x1={104 + i * 105} y1={64} x2={113 + i * 105} y2={64} />}
          </g>
        ))}
      </Svg>
    </Fig>
  )
}

export function RiskEq() {
  return (
    <Fig cap="Un risque naît quand une menace exploite une vulnérabilité ; sa gravité dépend de la probabilité et de l'impact.">
      <Svg w={640} h={120} label="Équation du risque">
        <Box x={20} y={30} w={120} h={56} t="Menace" sub="virus, vol, panne" tone="e" />
        <Txt x={160} y={65} t="×" cls="d-t" s={22} />
        <Box x={180} y={30} w={130} h={56} t="Vulnérabilité" sub="faille, absence MAJ" tone="d" />
        <Txt x={330} y={65} t="×" cls="d-t" s={22} />
        <Box x={350} y={30} w={110} h={56} t="Impact" sub="perte, arrêt" tone="c" />
        <Txt x={480} y={65} t="=" cls="d-t" s={22} />
        <Box x={500} y={30} w={120} h={56} t="Risque" sub="à traiter" tone="h" />
      </Svg>
    </Fig>
  )
}

export function RgbCmyk() {
  return (
    <Fig cap="RVB : synthèse additive (lumière, écrans) — R+V+B = blanc. CMJN : synthèse soustractive (encre, impression) — C+M+J = noir (théorique).">
      <Svg w={640} h={220} label="RVB et CMJN">
        <g style={{ mixBlendMode: 'screen' }}>
          <circle cx={130} cy={85} r={55} fill="#ff3b3b" opacity={0.85} />
          <circle cx={180} cy={85} r={55} fill="#2fd05a" opacity={0.85} />
          <circle cx={155} cy={130} r={55} fill="#3b6bff" opacity={0.85} />
        </g>
        <g style={{ mixBlendMode: 'multiply' }}>
          <circle cx={460} cy={85} r={55} fill="#00b7eb" opacity={0.8} />
          <circle cx={510} cy={85} r={55} fill="#ff2fa0" opacity={0.8} />
          <circle cx={485} cy={130} r={55} fill="#ffe02f" opacity={0.85} />
        </g>
        <Txt x={155} y={212} t="RVB · 0 à 255 par canal (intensité)" cls="d-t" />
        <Txt x={485} y={212} t="CMJN · 0 à 100 % d'encre" cls="d-t" />
      </Svg>
    </Fig>
  )
}

export function EntrepriseTiers() {
  const t: [string, string, number, number][] = [
    ['Clients', 'ventes', 20, 20], ['Fournisseurs', 'achats', 450, 20], ['État', 'impôts, taxes', 20, 170],
    ['Banques', 'crédits, intérêts', 450, 170], ['Salariés', 'travail ↔ salaire', 20, 95], ['Associés', 'capital ↔ dividendes', 450, 95],
  ]
  return (
    <Fig cap="L'entreprise au centre de flux réels (biens, travail) et monétaires (argent) avec ses partenaires.">
      <Svg w={640} h={230} label="Entreprise et tiers">
        <Box x={240} y={85} w={160} h={60} t="Entreprise" tone="h" fs={16} />
        {t.map(([n, s, x, y]) => (
          <g key={n}>
            <Box x={x} y={y} w={170} h={44} t={n} sub={s} tone="a" fs={13} />
            <Line x1={x < 300 ? x + 170 : x} y1={y + 22} x2={x < 300 ? 240 : 400} y2={115} both />
          </g>
        ))}
      </Svg>
    </Fig>
  )
}

export function CoverLetter() {
  return (
    <Fig cap="Structure d'une lettre de motivation (cover / application letter) en anglais.">
      <Svg w={640} h={330} label="Structure de lettre">
        <rect x={120} y={10} width={400} height={310} rx={6} className="d-box d-n" />
        <Box x={360} y={22} w={150} h={46} t="Sender's address" sub="name, P.O Box, tel" tone="a" fs={12} />
        <Box x={360} y={74} w={150} h={22} t="Date" tone="n" fs={11} r={4} />
        <Box x={130} y={100} w={170} h={46} t="Recipient's address" sub="title, company" tone="b" fs={12} />
        <Box x={130} y={152} w={380} h={22} t="Subject: Application for the post of IT Officer" tone="h" fs={11} r={4} />
        <Box x={130} y={180} w={160} h={22} t="Dear Sir/Madam," tone="n" fs={11} r={4} />
        <Box x={130} y={208} w={380} h={24} t="§1 position + where you saw the offer" tone="c" fs={11} r={4} />
        <Box x={130} y={236} w={380} h={24} t="§2–3 skills matched to duties" tone="c" fs={11} r={4} />
        <Box x={130} y={264} w={380} h={22} t="§4 availability, interview request" tone="c" fs={11} r={4} />
        <Box x={130} y={292} w={380} h={22} t="Yours faithfully, signature · Encl.: CV, diplomas" tone="d" fs={11} r={4} />
      </Svg>
    </Fig>
  )
}

export function Shannon() {
  return (
    <Fig cap="Capacité d'un canal (Shannon) : elle croît avec la bande passante W et, plus lentement, avec le rapport signal/bruit.">
      <Svg w={640} h={120} label="Formule de Shannon">
        <Box x={110} y={20} w={420} h={60} t="C = W · log₂(1 + S/B)" sub="C en bit/s · W en Hz · S/B linéaire" tone="h" fs={20} />
        <Txt x={320} y={108} t="S/B (dB) = 10·log₁₀(S/B) → 30 dB = 1000 · 35 dB ≈ 3162 · 40 dB = 10 000" cls="d-t" />
      </Svg>
    </Fig>
  )
}
