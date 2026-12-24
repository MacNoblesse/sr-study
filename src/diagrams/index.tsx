import type { ComponentType } from 'react'
import * as net from './net'
import * as sys from './sys'
import * as tel from './telecom'

// Registre des schémas, appelés dans le contenu par [[schema:id]].
const REG: Record<string, ComponentType> = {
  'osi-tcpip': net.OsiTcpIp,
  'ethernet-frame': net.EthernetFrame,
  'campus-3': net.Campus3,
  'vlan-trunk': net.VlanTrunk,
  stp: net.StpTopo,
  hsrp: net.Hsrp,
  dmz: net.Dmz,
  'vpn-ipsec': net.VpnIpsec,
  cia: net.Cia,
  nat: net.Nat,
  'ospf-areas': net.OspfAreas,
  etherchannel: net.EtherChannel,
  'wifi-sec': net.WifiSec,
  'archi-2g-4g': tel.Archi2g4g,
  'fh-link': tel.FhLink,
  'link-budget': tel.LinkBudget,
  'gsm-tdma': tel.GsmTdma,
  handover: tel.Handover,
  'fiber-structure': tel.FiberStructure,
  ftth: tel.Ftth,
  vxlan: tel.Vxlan,
  mtbf: tel.Mtbf,
  soa: tel.Soa,
  'process-states': sys.ProcessStates,
  paging: sys.Paging,
  'fork-tree': sys.ForkTree,
  sockets: sys.SocketFlow,
  hadoop: sys.Hadoop,
  mapreduce: sys.MapReduce,
  '5v': sys.FiveV,
  dora: sys.Dora,
  'ad-forest': sys.AdForest,
  dns: sys.DnsResolution,
  'audit-steps': sys.AuditSteps,
  risk: sys.RiskEq,
  'rgb-cmyk': sys.RgbCmyk,
  'entreprise-tiers': sys.EntrepriseTiers,
  'cover-letter': sys.CoverLetter,
  shannon: sys.Shannon,
}

export function Diagram({ id }: { id: string }) {
  const C = REG[id]
  if (!C) return null
  return <C />
}
