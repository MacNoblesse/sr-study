import type { BasePack, Subject } from '../types'
import bigdata from './bigdata'
import secu from './secu'
import ccna3 from './ccna3'
import hcna from './hcna'
import adminres from './adminres'
import adminsys from './adminsys'
import progsys from './progsys'
import seavance from './seavance'
import anglais from './anglais'
import entreprise from './entreprise'
import droit from './droit'
import structuration from './structuration'
import archi from './archi'
import mobiles from './mobiles'
import fibre from './fibre'
import audit from './audit'
import multimedia from './multimedia'

import bigdataBase from './base/bigdata'
import secuBase from './base/secu'
import ccna3Base from './base/ccna3'
import hcnaBase from './base/hcna'
import adminresBase from './base/adminres'
import adminsysBase from './base/adminsys'
import progsysBase from './base/progsys'
import seavanceBase from './base/seavance'
import anglaisBase from './base/anglais'
import entrepriseBase from './base/entreprise'
import droitBase from './base/droit'
import structurationBase from './base/structuration'
import archiBase from './base/archi'
import mobilesBase from './base/mobiles'
import fibreBase from './base/fibre'
import auditBase from './base/audit'
import multimediaBase from './base/multimedia'

/** Ajoute les notions générales du cours devant les fiches tirées des épreuves. */
const withBase = (s: Subject, b: BasePack): Subject => ({
  ...s,
  chapters: [...b.chapters.map((c) => ({ ...c, kind: 'base' as const })), ...s.chapters.map((c) => ({ ...c, kind: c.kind ?? ('exam' as const) }))],
  flash: [...s.flash, ...b.flash],
  qcm: [...s.qcm, ...b.qcm],
  tf: [...s.tf, ...(b.tf ?? [])],
  pairs: [...s.pairs, ...(b.pairs ?? [])],
})

const bases: Record<string, BasePack> = {
  bigdata: bigdataBase, secu: secuBase, ccna3: ccna3Base, hcna: hcnaBase, adminres: adminresBase, adminsys: adminsysBase, progsys: progsysBase, seavance: seavanceBase, anglais: anglaisBase, entreprise: entrepriseBase, droit: droitBase, structuration: structurationBase, archi: archiBase, mobiles: mobilesBase, fibre: fibreBase, audit: auditBase, multimedia: multimediaBase,
}

export const subjects: Subject[] = [
  bigdata, secu, ccna3, hcna, adminres, adminsys, progsys, seavance, anglais,
  entreprise, droit, structuration, archi, mobiles, fibre, audit, multimedia,
].map((s) => withBase(s, bases[s.id]))

export const byId: Record<string, Subject> = Object.fromEntries(subjects.map((s) => [s.id, s]))

/** Unités d'enseignement, dans l'ordre du programme, avec leur couleur. */
export const ues: { name: string; color: string; semester: 'S5' | 'S6' }[] = [
  { name: 'Sécurité', color: '#E5484D', semester: 'S5' },
  { name: 'Réseaux et programmation', color: '#2F6FED', semester: 'S5' },
  { name: 'Management des systèmes et réseaux', color: '#0E9F8E', semester: 'S5' },
  { name: "Système d'exploitation", color: '#7C5CFF', semester: 'S5' },
  { name: 'Langues et communication', color: '#E07B1F', semester: 'S5' },
  { name: 'Droit et Entreprenariat', color: '#B7791F', semester: 'S6' },
  { name: 'Architecture', color: '#1F8FBF', semester: 'S6' },
  { name: 'Communication optique et mobile', color: '#D6409F', semester: 'S6' },
  { name: 'Audit et Multimédia', color: '#5A9E2F', semester: 'S6' },
]

export const ueColor = (ue: string) => ues.find((u) => u.name === ue)?.color ?? '#2F6FED'
export const subjectColor = (s: Subject) => ueColor(s.ue)
