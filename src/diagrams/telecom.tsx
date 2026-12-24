import { Box, Fig, Line, Svg, Txt } from './kit'

// Réseaux mobiles, faisceaux hertziens, fibre optique, architecture.

export function Archi2g4g() {
  return (
    <Fig cap="De la 2G à la 4G : le cœur passe du circuit (MSC) au tout-IP (EPC). À savoir nommer sur le schéma de l'épreuve.">
      <Svg w={640} h={330} label="Architectures 2G 3G 4G">
        <Txt x={110} y={22} t="2G GSM" cls="d-t" s={14} />
        <Txt x={320} y={22} t="3G UMTS" cls="d-t" s={14} />
        <Txt x={530} y={22} t="4G LTE" cls="d-t" s={14} />
        <Box x={50} y={40} w={120} h={40} t="MSC / VLR" sub="cœur circuit" tone="c" fs={13} />
        <Box x={50} y={130} w={120} h={40} t="BSC" tone="a" />
        <Box x={50} y={220} w={120} h={40} t="BTS" tone="b" />
        <Box x={50} y={280} w={120} h={34} t="MS (mobile)" tone="n" fs={12} />
        <Line x1={110} y1={130} x2={110} y2={80} />
        <Txt x={140} y={110} t="A" cls="d-t" />
        <Line x1={110} y1={220} x2={110} y2={170} />
        <Txt x={145} y={200} t="Abis" cls="d-t" />
        <Line x1={110} y1={280} x2={110} y2={260} />
        <Txt x={140} y={276} t="Um" cls="d-t" />
        <Box x={250} y={40} w={70} h={40} t="SGSN" tone="c" fs={12} />
        <Box x={330} y={40} w={70} h={40} t="GGSN" tone="c" fs={12} />
        <Box x={260} y={130} w={120} h={40} t="RNC" tone="a" />
        <Box x={260} y={220} w={120} h={40} t="NodeB" tone="b" />
        <Box x={260} y={280} w={120} h={34} t="UE" tone="n" fs={12} />
        <Line x1={320} y1={130} x2={285} y2={80} />
        <Line x1={320} y1={220} x2={320} y2={170} />
        <Txt x={348} y={200} t="Iub" cls="d-t" />
        <Line x1={320} y1={280} x2={320} y2={260} />
        <Box x={460} y={40} w={70} h={40} t="MME" tone="c" fs={12} />
        <Box x={540} y={40} w={80} h={40} t="S-GW/P-GW" tone="c" fs={11} />
        <Txt x={540} y={100} t="EPC (tout IP)" />
        <Box x={470} y={180} w={120} h={46} t="eNodeB" sub="radio + contrôle" tone="b" />
        <Box x={470} y={280} w={120} h={34} t="UE" tone="n" fs={12} />
        <Line x1={510} y1={180} x2={495} y2={80} />
        <Line x1={555} y1={180} x2={580} y2={80} />
        <Txt x={560} y={155} t="S1" cls="d-t" />
        <Line x1={530} y1={280} x2={530} y2={226} />
        <Txt x={560} y={260} t="X2 entre eNodeB" />
      </Svg>
    </Fig>
  )
}

export function FhLink() {
  return (
    <Fig cap="Faisceau hertzien : IDU (modem, à l'intérieur) → câble coaxial → ODU (radio) → antenne parabolique, en visibilité directe.">
      <Svg w={640} h={230} label="Faisceau hertzien">
        <rect x={60} y={60} width={8} height={150} className="d-box d-n" />
        <rect x={572} y={60} width={8} height={150} className="d-box d-n" />
        <ellipse cx={86} cy={80} rx={14} ry={26} className="d-box d-a" />
        <ellipse cx={554} cy={80} rx={14} ry={26} className="d-box d-a" />
        <Box x={74} y={110} w={56} h={26} t="ODU" tone="c" fs={11} r={4} />
        <Box x={510} y={110} w={56} h={26} t="ODU" tone="c" fs={11} r={4} />
        <Box x={20} y={185} w={90} h={30} t="IDU" tone="b" fs={12} r={4} />
        <Box x={530} y={185} w={90} h={30} t="IDU" tone="b" fs={12} r={4} />
        <Line x1={100} y1={80} x2={540} y2={80} both />
        <ellipse cx={320} cy={80} rx={220} ry={30} className="d-fresnel" />
        <Txt x={320} y={60} t="1er ellipsoïde de Fresnel à dégager" />
        <Txt x={320} y={128} t="distance d (km), fréquence f (GHz)" />
        <path d="M70,210 Q200,170 320,195 T570,210" className="d-ground" />
        <Txt x={320} y={222} t="profil du terrain" />
      </Svg>
    </Fig>
  )
}

export function LinkBudget() {
  return (
    <Fig cap="Bilan de liaison : on part de la puissance émise, on ajoute les gains, on retire les pertes. Si Pr > seuil (+ marge), la liaison passe.">
      <Svg w={640} h={150} label="Bilan de liaison">
        <Box x={10} y={40} w={90} h={50} t="Pe" sub="dBm" tone="b" />
        <Box x={120} y={40} w={90} h={50} t="+ Ge" sub="dBi" tone="h" />
        <Box x={230} y={40} w={110} h={50} t="− pertes" sub="câbles, atmo." tone="e" />
        <Box x={360} y={40} w={90} h={50} t="− L" sub="espace libre" tone="e" />
        <Box x={470} y={40} w={70} h={50} t="+ Gr" sub="dBi" tone="h" />
        <Box x={560} y={40} w={70} h={50} t="= Pr" sub="dBm" tone="a" />
        <Txt x={320} y={125} t="L (dB) = 92,4 + 20·log f(GHz) + 20·log d(km)" cls="d-t" s={14} />
      </Svg>
    </Fig>
  )
}

export function GsmTdma() {
  return (
    <Fig cap="GSM : chaque porteuse (200 kHz) porte une trame TDMA de 8 intervalles de temps (IT), durée 4,615 ms. Un IT = un canal de parole plein débit.">
      <Svg w={640} h={140} label="Trame TDMA GSM">
        {Array.from({ length: 8 }, (_, i) => (
          <Box key={i} x={40 + i * 70} y={30} w={66} h={50} t={`IT ${i}`} tone={i === 0 ? 'h' : i === 3 ? 'b' : 'n'} r={4} fs={13} />
        ))}
        <Line x1={40} y1={100} x2={600} y2={100} both />
        <Txt x={320} y={120} t="1 trame = 4,615 ms · 1 IT ≈ 577 µs · IT0 souvent réservé à la signalisation (BCCH)" />
      </Svg>
    </Fig>
  )
}

export function Handover() {
  return (
    <Fig cap="Hard handover : on coupe puis on reconnecte (« break before make »). Soft handover (3G CDMA) : le mobile reste relié aux deux cellules (« make before break »).">
      <Svg w={640} h={200} label="Handover">
        <circle cx={200} cy={100} r={90} className="d-box d-a" style={{ fillOpacity: 0.25 }} />
        <circle cx={440} cy={100} r={90} className="d-box d-b" style={{ fillOpacity: 0.25 }} />
        <Box x={170} y={85} w={60} h={30} t="BTS 1" tone="a" fs={12} />
        <Box x={410} y={85} w={60} h={30} t="BTS 2" tone="b" fs={12} />
        <Box x={295} y={130} w={50} h={28} t="MS" tone="h" fs={13} />
        <Line x1={250} y1={100} x2={300} y2={130} dash />
        <Line x1={390} y1={100} x2={340} y2={130} />
        <Txt x={320} y={190} t="zone de recouvrement : décision sur la puissance reçue (RXLEV) et la qualité" />
      </Svg>
    </Fig>
  )
}

export function FiberStructure() {
  return (
    <Fig cap="Structure d'une fibre : le cœur guide la lumière par réflexion totale car son indice n1 est supérieur à celui de la gaine n2.">
      <Svg w={640} h={200} label="Structure fibre optique">
        <rect x={40} y={40} width={560} height={120} rx={60} className="d-box d-n" />
        <rect x={40} y={65} width={560} height={70} rx={35} className="d-box d-a" />
        <rect x={40} y={90} width={560} height={20} rx={10} className="d-box d-h" />
        <polyline points="60,100 160,92 260,108 360,92 460,108 580,96" className="d-ray" />
        <Txt x={620} y={56} t="revêtement" a="end" />
        <Txt x={620} y={150} t="gaine n2 (125 µm)" a="end" />
        <Txt x={320} y={185} t="cœur n1 : 9 µm (monomode) · 50 ou 62,5 µm (multimode)" cls="d-t" />
      </Svg>
    </Fig>
  )
}

export function Ftth() {
  return (
    <Fig cap="Déploiement FTTH : du central (NRO) jusqu'à la prise de l'abonné (PTO), en passant par le point de mutualisation et le boîtier d'étage.">
      <Svg w={640} h={210} label="Réseau FTTH">
        <Box x={10} y={70} w={100} h={60} t="NRO" sub="OLT" tone="c" />
        <Box x={150} y={70} w={110} h={60} t="SRO / PM" sub="coupleur 1:64" tone="a" />
        <Box x={300} y={70} w={100} h={60} t="PBO" sub="boîtier d'étage" tone="b" />
        <Box x={440} y={70} w={80} h={60} t="PTO" sub="prise" tone="d" />
        <Box x={550} y={70} w={80} h={60} t="ONT" sub="box" tone="h" />
        <Line x1={110} y1={100} x2={150} y2={100} />
        <Line x1={260} y1={100} x2={300} y2={100} />
        <Line x1={400} y1={100} x2={440} y2={100} />
        <Line x1={520} y1={100} x2={550} y2={100} />
        <Txt x={130} y={160} t="transport" />
        <Txt x={280} y={160} t="distribution" />
        <Txt x={420} y={160} t="branchement" />
        <Txt x={320} y={195} t="Architecture PON : passive (pas d'alimentation entre OLT et ONT)" cls="d-t" />
      </Svg>
    </Fig>
  )
}

export function Vxlan() {
  return (
    <Fig cap="VXLAN encapsule une trame Ethernet dans de l'UDP/IP : on étend un réseau de niveau 2 au-dessus d'un réseau IP. Identifiant VNI sur 24 bits.">
      <Svg w={640} h={130} label="Encapsulation VXLAN">
        {([
          ['Ethernet ext.', 'n'], ['IP ext.', 'c'], ['UDP 4789', 'b'], ['VXLAN VNI 24 b', 'h'], ['Trame Ethernet d\'origine', 'a'],
        ] as const).map(([t, tone], i) => (
          <Box key={t} x={10 + i * 125 + (i === 4 ? 0 : 0)} y={30} w={i === 4 ? 120 : 118} h={50} t={t} tone={tone} r={4} fs={11} />
        ))}
        <Txt x={320} y={110} t="VLAN : 12 bits → 4 094 réseaux · VXLAN : 24 bits → 16 millions" cls="d-t" />
      </Svg>
    </Fig>
  )
}

export function Mtbf() {
  return (
    <Fig cap="MTBF = temps moyen entre deux pannes · MTTR = temps moyen de réparation. Disponibilité = MTBF / (MTBF + MTTR).">
      <Svg w={640} h={130} label="MTBF et MTTR">
        <rect x={20} y={40} width={230} height={34} rx={4} className="d-box d-b" />
        <rect x={250} y={40} width={50} height={34} rx={4} className="d-box d-e" />
        <rect x={300} y={40} width={250} height={34} rx={4} className="d-box d-b" />
        <rect x={550} y={40} width={50} height={34} rx={4} className="d-box d-e" />
        <Txt x={135} y={62} t="fonctionne" cls="d-t" />
        <Txt x={275} y={62} t="panne" cls="d-t" s={11} />
        <Txt x={425} y={62} t="fonctionne" cls="d-t" />
        <Txt x={575} y={62} t="panne" cls="d-t" s={11} />
        <Line x1={20} y1={95} x2={250} y2={95} both />
        <Txt x={135} y={115} t="MTBF" cls="d-t" s={13} />
        <Line x1={250} y1={95} x2={300} y2={95} both />
        <Txt x={275} y={115} t="MTTR" cls="d-t" s={13} />
      </Svg>
    </Fig>
  )
}

export function Soa() {
  return (
    <Fig cap="SOA : les applications consomment des services faiblement couplés, exposés via un bus de services (ESB).">
      <Svg w={640} h={220} label="Architecture SOA">
        <Box x={40} y={20} w={560} h={40} t="Présentation : portails, applis mobiles" tone="a" />
        <Box x={40} y={70} w={560} h={40} t="Processus métier (orchestration)" tone="c" />
        <Box x={40} y={120} w={560} h={40} t="Bus de services (ESB) · services métier réutilisables" tone="h" />
        <Box x={40} y={170} w={270} h={40} t="Applications existantes" tone="n" />
        <Box x={330} y={170} w={270} h={40} t="Bases de données" tone="n" />
      </Svg>
    </Fig>
  )
}
