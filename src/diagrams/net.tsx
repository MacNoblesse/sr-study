import { Box, Fig, Line, Svg, Txt, type Tone } from './kit'

// Schémas réseaux (modèles, campus, Cisco, sécurité).

export function OsiTcpIp() {
  const osi = ['Application', 'Présentation', 'Session', 'Transport', 'Réseau', 'Liaison', 'Physique']
  const pdu = ['Données', 'Données', 'Données', 'Segment', 'Paquet', 'Trame', 'Bits']
  const ex = ['HTTP, DNS, FTP', 'TLS, JPEG, ASCII', 'NetBIOS, RPC', 'TCP, UDP', 'IP, ICMP, OSPF', 'Ethernet, PPP, ARP', 'Câble, fibre, radio']
  const tones: Tone[] = ['a', 'a', 'a', 'b', 'c', 'd', 'e']
  return (
    <Fig cap="Les 7 couches OSI face aux 4 couches TCP/IP, avec l'unité de données (PDU) et des exemples.">
      <Svg w={640} h={360} label="Modèle OSI et TCP/IP">
        <Txt x={30} y={20} t="N°" a="start" cls="d-t" />
        <Txt x={140} y={20} t="OSI" cls="d-t" s={13} />
        <Txt x={300} y={20} t="PDU" cls="d-t" s={13} />
        <Txt x={445} y={20} t="Exemples" cls="d-t" s={13} />
        <Txt x={590} y={20} t="TCP/IP" cls="d-t" s={13} />
        {osi.map((o, i) => (
          <g key={o}>
            <Txt x={34} y={53 + i * 46} t={String(7 - i)} cls="d-t" s={14} />
            <Box x={60} y={32 + i * 46} w={160} h={38} t={o} tone={tones[i]} />
            <Txt x={300} y={56 + i * 46} t={pdu[i]} />
            <Txt x={445} y={56 + i * 46} t={ex[i]} />
          </g>
        ))}
        <Box x={545} y={32} w={90} h={130} t="Application" tone="a" fs={12} />
        <Box x={545} y={170} w={90} h={38} t="Transport" tone="b" fs={12} />
        <Box x={545} y={216} w={90} h={38} t="Internet" tone="c" fs={12} />
        <Box x={545} y={262} w={90} h={84} t="Accès réseau" tone="d" fs={12} />
      </Svg>
    </Fig>
  )
}

export function EthernetFrame() {
  const f: [string, string, number, Tone][] = [
    ['Préambule', '7 o', 70, 'h'], ['SFD', '1 o', 44, 'h'], ['MAC dest.', '6 o', 76, 'a'], ['MAC src', '6 o', 76, 'a'],
    ['Type', '2 o', 52, 'b'], ['Données', '46–1500 o', 196, 'n'], ['FCS', '4 o', 56, 'e'],
  ]
  let x = 20
  return (
    <Fig cap="Trame Ethernet II. Le préambule (amorce) sert à synchroniser l'horloge du récepteur ; le FCS détecte les erreurs (CRC).">
      <Svg w={640} h={120} label="Trame Ethernet">
        {f.map(([t, s, w, tone]) => {
          const el = <Box key={t} x={x} y={20} w={w - 4} h={56} t={t} sub={s} tone={tone} r={4} fs={12} />
          x += w
          return el
        })}
        <Txt x={77} y={100} t="synchronisation" />
        <Txt x={430} y={100} t="charge utile (min 46 o → trame min 64 o)" />
      </Svg>
    </Fig>
  )
}

export function Campus3() {
  return (
    <Fig cap="Modèle hiérarchique Cisco à 3 couches : chaque couche a un rôle, ce qui facilite la redondance et l'évolution.">
      <Svg w={640} h={330} label="Architecture campus à 3 couches">
        <Txt x={20} y={60} t="Cœur" a="start" cls="d-t" s={14} />
        <Txt x={20} y={76} t="transport rapide" a="start" />
        <Txt x={20} y={160} t="Distribution" a="start" cls="d-t" s={14} />
        <Txt x={20} y={176} t="routage, ACL, VLAN" a="start" />
        <Txt x={20} y={260} t="Accès" a="start" cls="d-t" s={14} />
        <Txt x={20} y={276} t="ports, PoE, sécurité" a="start" />
        <Box x={250} y={40} w={110} h={44} t="Cœur 1" tone="c" />
        <Box x={430} y={40} w={110} h={44} t="Cœur 2" tone="c" />
        <Box x={220} y={140} w={110} h={44} t="Distrib. A" tone="a" />
        <Box x={460} y={140} w={110} h={44} t="Distrib. B" tone="a" />
        {[170, 290, 410, 530].map((x) => (
          <Box key={x} x={x} y={240} w={90} h={40} t="Accès" tone="b" />
        ))}
        <Line x1={360} y1={62} x2={430} y2={62} arrow={false} />
        <Line x1={305} y1={84} x2={275} y2={140} arrow={false} />
        <Line x1={305} y1={84} x2={515} y2={140} arrow={false} dash />
        <Line x1={485} y1={84} x2={515} y2={140} arrow={false} />
        <Line x1={485} y1={84} x2={275} y2={140} arrow={false} dash />
        {[215, 335].map((x) => (
          <g key={x}>
            <Line x1={275} y1={184} x2={x} y2={240} arrow={false} />
            <Line x1={515} y1={184} x2={x} y2={240} arrow={false} dash />
          </g>
        ))}
        {[455, 575].map((x) => (
          <g key={x}>
            <Line x1={515} y1={184} x2={x} y2={240} arrow={false} />
            <Line x1={275} y1={184} x2={x} y2={240} arrow={false} dash />
          </g>
        ))}
        <Txt x={400} y={310} t="Liens en pointillé = redondance" />
      </Svg>
    </Fig>
  )
}

export function VlanTrunk() {
  return (
    <Fig cap="Deux VLAN sur deux commutateurs reliés par un trunk 802.1Q. Le routeur fait le routage inter-VLAN (router-on-a-stick).">
      <Svg w={640} h={280} label="VLAN et trunk">
        <Box x={250} y={20} w={140} h={44} t="Routeur HQ" sub="G0/0.10 · G0/0.20" tone="c" />
        <Box x={120} y={120} w={120} h={44} t="SW1" tone="a" />
        <Box x={400} y={120} w={120} h={44} t="SW2" tone="a" />
        <Line x1={300} y1={64} x2={190} y2={120} arrow={false} />
        <Txt x={210} y={92} t="trunk" />
        <Line x1={240} y1={142} x2={400} y2={142} arrow={false} />
        <Txt x={320} y={135} t="trunk 802.1Q" />
        <Txt x={320} y={158} t="VLAN natif 99 (non tagué)" />
        <Box x={40} y={210} w={110} h={40} t="PC Compta" sub="VLAN 10" tone="b" />
        <Box x={190} y={210} w={110} h={40} t="PC Direction" sub="VLAN 20" tone="d" />
        <Box x={340} y={210} w={110} h={40} t="PC Compta" sub="VLAN 10" tone="b" />
        <Box x={490} y={210} w={110} h={40} t="PC Direction" sub="VLAN 20" tone="d" />
        <Line x1={150} y1={164} x2={95} y2={210} arrow={false} />
        <Line x1={210} y1={164} x2={245} y2={210} arrow={false} />
        <Line x1={430} y1={164} x2={395} y2={210} arrow={false} />
        <Line x1={490} y1={164} x2={545} y2={210} arrow={false} />
      </Svg>
    </Fig>
  )
}

export function StpTopo() {
  return (
    <Fig cap="STP coupe la boucle : le pont racine (Bridge ID le plus bas) a tous ses ports désignés ; un port est mis en blocage.">
      <Svg w={640} h={270} label="Spanning Tree">
        <Box x={250} y={20} w={140} h={50} t="S1 racine" sub="prio 4096" tone="h" />
        <Box x={90} y={180} w={140} h={50} t="S2" sub="prio 32768" tone="a" />
        <Box x={410} y={180} w={140} h={50} t="S3" sub="prio 32768" tone="a" />
        <Line x1={290} y1={70} x2={180} y2={180} arrow={false} />
        <Line x1={350} y1={70} x2={460} y2={180} arrow={false} />
        <Line x1={230} y1={205} x2={410} y2={205} arrow={false} dash />
        <Txt x={215} y={120} t="D" cls="d-t" s={13} />
        <Txt x={190} y={165} t="R" cls="d-t" s={13} />
        <Txt x={425} y={120} t="D" cls="d-t" s={13} />
        <Txt x={450} y={165} t="R" cls="d-t" s={13} />
        <Txt x={250} y={198} t="D" cls="d-t" s={13} />
        <Txt x={392} y={198} t="✕ bloqué" cls="d-t" s={13} />
        <Txt x={320} y={255} t="R = port racine · D = port désigné · lien en pointillé = bloqué" />
      </Svg>
    </Fig>
  )
}

export function Hsrp() {
  return (
    <Fig cap="HSRP : deux routeurs partagent une IP virtuelle (passerelle des PC). Le routeur actif répond ; le routeur de secours prend le relais.">
      <Svg w={640} h={260} label="HSRP">
        <Box x={250} y={20} w={140} h={40} t="Internet / WAN" tone="n" />
        <Box x={120} y={100} w={150} h={50} t="R1 actif" sub="prio 110" tone="b" />
        <Box x={370} y={100} w={150} h={50} t="R2 secours" sub="prio 100" tone="n" />
        <Line x1={195} y1={100} x2={290} y2={60} arrow={false} />
        <Line x1={445} y1={100} x2={350} y2={60} arrow={false} />
        <Line x1={270} y1={125} x2={370} y2={125} arrow={false} dash />
        <Txt x={320} y={118} t="hello / 3 s" />
        <Box x={215} y={190} w={210} h={46} t="IP virtuelle 192.168.1.254" sub="passerelle par défaut des PC" tone="h" />
        <Line x1={195} y1={150} x2={260} y2={190} arrow={false} />
        <Line x1={445} y1={150} x2={380} y2={190} arrow={false} dash />
      </Svg>
    </Fig>
  )
}

export function Dmz() {
  return (
    <Fig cap="Une DMZ isole les serveurs accessibles depuis Internet (web, messagerie) du réseau interne.">
      <Svg w={640} h={250} label="DMZ">
        <Box x={20} y={100} w={110} h={50} t="Internet" tone="n" />
        <Box x={190} y={95} w={130} h={60} t="Pare-feu" sub="règles / filtrage" tone="e" />
        <Box x={400} y={20} w={200} h={70} t="DMZ" sub="serveur web · messagerie" tone="d" />
        <Box x={400} y={160} w={200} h={70} t="LAN interne" sub="postes · BD · AD" tone="b" />
        <Line x1={130} y1={125} x2={190} y2={125} both />
        <Line x1={320} y1={110} x2={400} y2={60} both />
        <Line x1={320} y1={140} x2={400} y2={190} both />
        <Txt x={360} y={238} t="Internet → DMZ : autorisé sur ports précis ; Internet → LAN : interdit" />
      </Svg>
    </Fig>
  )
}

export function VpnIpsec() {
  return (
    <Fig cap="VPN site à site IPsec : un tunnel chiffré traverse Internet entre les deux sites (ex. Yaoundé et Yagoua).">
      <Svg w={640} h={200} label="VPN IPsec">
        <Box x={20} y={70} w={130} h={60} t="Site Yaoundé" sub="LAN 10.0.0.0/22" tone="b" />
        <Box x={490} y={70} w={130} h={60} t="Site Yagoua" sub="LAN 10.0.4.0/23" tone="b" />
        <Box x={180} y={80} w={70} h={40} t="R1" tone="c" />
        <Box x={390} y={80} w={70} h={40} t="R2" tone="c" />
        <Line x1={150} y1={100} x2={180} y2={100} arrow={false} />
        <Line x1={460} y1={100} x2={490} y2={100} arrow={false} />
        <rect x={250} y={86} width={140} height={28} rx={14} className="d-box d-h" />
        <Txt x={320} y={105} t="tunnel ESP chiffré" cls="d-t" />
        <Txt x={320} y={60} t="Internet (non fiable)" />
        <Txt x={320} y={150} t="IKE négocie les clés · ESP chiffre + intègre · AH intègre seulement" />
      </Svg>
    </Fig>
  )
}

export function Cia() {
  return (
    <Fig cap="La triade CIA (DIC en français) : ce que la sécurité doit protéger.">
      <Svg w={640} h={240} label="Triade CIA">
        <polygon points="320,20 140,210 500,210" className="d-box d-h" />
        <Txt x={320} y={60} t="Confidentialité" cls="d-t" s={15} />
        <Txt x={320} y={78} t="chiffrement, contrôle d'accès" />
        <Txt x={195} y={195} t="Intégrité" cls="d-t" s={15} />
        <Txt x={195} y={230} t="hachage, signature" />
        <Txt x={445} y={195} t="Disponibilité" cls="d-t" s={15} />
        <Txt x={445} y={230} t="redondance, sauvegarde, anti-DoS" />
      </Svg>
    </Fig>
  )
}

export function Nat() {
  return (
    <Fig cap="NAT/PAT : les adresses privées sortent toutes avec l'adresse publique du routeur ; le numéro de port distingue les sessions.">
      <Svg w={640} h={220} label="NAT">
        <Box x={20} y={30} w={150} h={40} t="PC1 192.168.1.10" tone="b" fs={12} />
        <Box x={20} y={90} w={150} h={40} t="PC2 192.168.1.11" tone="b" fs={12} />
        <Box x={20} y={150} w={150} h={40} t="Serveur 192.168.1.5" tone="d" fs={12} />
        <Box x={250} y={80} w={140} h={60} t="RTA (NAT)" sub="inside → outside" tone="c" />
        <Box x={470} y={80} w={150} h={60} t="Internet" sub="IP publique 41.202.x.x" tone="n" />
        <Line x1={170} y1={50} x2={250} y2={100} />
        <Line x1={170} y1={110} x2={250} y2={110} />
        <Line x1={170} y1={170} x2={250} y2={125} both />
        <Line x1={390} y1={110} x2={470} y2={110} both />
        <Txt x={320} y={175} t="PC : PAT (overload)" />
        <Txt x={320} y={193} t="Serveur : NAT statique (accessible de l'extérieur)" />
      </Svg>
    </Fig>
  )
}

export function OspfAreas() {
  return (
    <Fig cap="OSPF multi-zones : toutes les zones se raccordent à la zone 0 (backbone) par un ABR.">
      <Svg w={640} h={230} label="Zones OSPF">
        <ellipse cx={320} cy={70} rx={130} ry={50} className="d-box d-h" />
        <Txt x={320} y={60} t="Area 0 (backbone)" cls="d-t" s={14} />
        <Txt x={320} y={80} t="routeurs internes" />
        <ellipse cx={130} cy={175} rx={110} ry={42} className="d-box d-a" />
        <Txt x={130} y={180} t="Area 1" cls="d-t" s={14} />
        <ellipse cx={510} cy={175} rx={110} ry={42} className="d-box d-b" />
        <Txt x={510} y={180} t="Area 2" cls="d-t" s={14} />
        <Box x={205} y={115} w={60} h={34} t="ABR" tone="c" />
        <Box x={375} y={115} w={60} h={34} t="ABR" tone="c" />
      </Svg>
    </Fig>
  )
}

export function EtherChannel() {
  return (
    <Fig cap="EtherChannel : plusieurs liens physiques identiques (vitesse, duplex, VLAN) vus comme un seul lien logique (Port-channel).">
      <Svg w={640} h={170} label="EtherChannel">
        <Box x={60} y={55} w={130} h={60} t="SW1" sub="PAgP desirable" tone="a" />
        <Box x={450} y={55} w={130} h={60} t="SW2" sub="PAgP auto" tone="a" />
        {[65, 80, 95, 110].map((y) => (
          <Line key={y} x1={190} y1={y - 5} x2={450} y2={y - 5} arrow={false} />
        ))}
        <ellipse cx={320} cy={82} rx={40} ry={34} className="d-box d-h" style={{ fillOpacity: 0.35 }} />
        <Txt x={320} y={145} t="Port-channel 1 : jusqu'à 8 liens actifs · LACP (802.3ad) ou PAgP (Cisco)" />
      </Svg>
    </Fig>
  )
}

export function WifiSec() {
  return (
    <Fig cap="Sécuriser un Wi-Fi d'entreprise : chiffrement, authentification, cloisonnement.">
      <Svg w={640} h={190} label="Sécurité Wi-Fi">
        <Box x={20} y={60} w={120} h={60} t="Borne Wi-Fi" sub="SSID entreprise" tone="a" />
        <Box x={190} y={20} w={200} h={40} t="WPA2/WPA3-Entreprise" tone="h" fs={13} />
        <Box x={190} y={75} w={200} h={40} t="802.1X + serveur RADIUS" tone="b" fs={13} />
        <Box x={190} y={130} w={200} h={40} t="VLAN invités séparé" tone="d" fs={13} />
        <Box x={430} y={20} w={190} h={40} t="Confidentialité" tone="n" fs={13} />
        <Box x={430} y={75} w={190} h={40} t="Seuls les ayants droit" tone="n" fs={13} />
        <Box x={430} y={130} w={190} h={40} t="Protéger le LAN" tone="n" fs={13} />
        {[40, 95, 150].map((y) => (
          <Line key={y} x1={390} y1={y} x2={430} y2={y} />
        ))}
      </Svg>
    </Fig>
  )
}
