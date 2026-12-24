// Générateurs d'exercices de calcul : chaque appel donne un nouvel énoncé
// avec la réponse et la méthode détaillée.

export interface CalcQ {
  prompt: string
  /** Réponse attendue (texte normalisé ou nombre). */
  answer: string | number
  /** Tolérance relative pour les réponses numériques (ex. 0.02 = 2 %). */
  tol?: number
  unit?: string
  /** Aide sur le format attendu. */
  hint?: string
  /** Correction pas à pas (mini-markdown). */
  steps: string
}

export interface CalcDef {
  id: string
  title: string
  gen: () => CalcQ
}

const rnd = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a
const pick = <T,>(xs: T[]): T => xs[rnd(0, xs.length - 1)]
const r2 = (x: number) => Math.round(x * 100) / 100
const log10 = Math.log10
const log2 = Math.log2

const ipToInt = (ip: number[]) => ((ip[0] << 24) | (ip[1] << 16) | (ip[2] << 8) | ip[3]) >>> 0
const intToIp = (n: number) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.')
const maskOf = (p: number) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0)

const defs: CalcDef[] = [
  {
    id: 'subnet',
    title: 'Sous-réseaux',
    gen() {
      const p = rnd(20, 29)
      const ip = [pick([10, 172, 192]), rnd(0, 255), rnd(0, 255), rnd(1, 254)]
      if (ip[0] === 172) ip[1] = rnd(16, 31)
      if (ip[0] === 192) ip[1] = 168
      const n = ipToInt(ip)
      const m = maskOf(p)
      const net = (n & m) >>> 0
      const bc = (net | (~m >>> 0)) >>> 0
      const hosts = 2 ** (32 - p) - 2
      const kind = pick(['net', 'bc', 'hosts', 'first'] as const)
      const base = `${ip.join('.')}/${p}`
      const steps = `Masque /${p} = ${intToIp(m)}, bloc de ${2 ** (32 - p)} adresses.
- Adresse réseau = IP ET masque = **${intToIp(net)}**
- Broadcast = **${intToIp(bc)}**
- Hôtes : ${intToIp(net + 1)} à ${intToIp(bc - 1)}, soit 2^${32 - p} − 2 = **${hosts}**`
      if (kind === 'net') return { prompt: `Adresse réseau de ${base} ?`, answer: intToIp(net), hint: 'ex. 10.0.0.0', steps }
      if (kind === 'bc') return { prompt: `Adresse de broadcast de ${base} ?`, answer: intToIp(bc), hint: 'ex. 10.0.0.255', steps }
      if (kind === 'first') return { prompt: `Première adresse d'hôte de ${base} ?`, answer: intToIp(net + 1), steps }
      return { prompt: `Nombre d'hôtes utilisables dans ${base} ?`, answer: hosts, tol: 0, steps }
    },
  },
  {
    id: 'wildcard',
    title: 'Masque générique',
    gen() {
      const p = rnd(16, 30)
      const w = ~maskOf(p) >>> 0
      return {
        prompt: `Masque générique (wildcard) d'un préfixe /${p} ?`,
        answer: intToIp(w),
        hint: 'ex. 0.0.0.255',
        steps: `Masque /${p} = ${intToIp(maskOf(p))}.
Wildcard = 255.255.255.255 − masque = **${intToIp(w)}**.`,
      }
    },
  },
  {
    id: 'vlsm',
    title: 'Préfixe pour N postes',
    gen() {
      const need = rnd(5, 900)
      let p = 30
      while (2 ** (32 - p) - 2 < need) p--
      return {
        prompt: `Quel préfixe le plus petit possible pour un service de ${need} postes ?`,
        answer: `/${p}`,
        hint: 'ex. /24',
        steps: `On cherche le plus petit bloc tel que 2^h − 2 ≥ ${need}.
2^${32 - p} − 2 = ${2 ** (32 - p) - 2} ≥ ${need}${p < 30 ? `, alors que 2^${31 - p} − 2 = ${2 ** (31 - p) - 2} ne suffit pas` : ''}.
Il faut ${32 - p} bits d'hôte → **/${p}**.`,
      }
    },
  },
  {
    id: 'fspl',
    title: 'Affaiblissement en espace libre',
    gen() {
      const f = pick([900, 1800, 2400, 5800, 7000, 13000, 18000])
      const d = rnd(2, 50)
      const L = 32.45 + 20 * log10(f) + 20 * log10(d)
      return {
        prompt: `Affaiblissement en espace libre à ${f} MHz sur ${d} km ?`,
        answer: r2(L),
        tol: 0.005,
        unit: 'dB',
        steps: `L = 32,45 + 20 log f(MHz) + 20 log d(km)
= 32,45 + ${r2(20 * log10(f))} + ${r2(20 * log10(d))} = **${r2(L)} dB**`,
      }
    },
  },
  {
    id: 'budget',
    title: 'Bilan de liaison',
    gen() {
      const pe = rnd(20, 33)
      const ge = rnd(25, 40)
      const gr = rnd(25, 40)
      const lb = rnd(2, 6)
      const L = rnd(120, 145)
      const pr = pe + ge + gr - lb - L
      return {
        prompt: `Pe = ${pe} dBm, Ge = ${ge} dBi, Gr = ${gr} dBi, pertes câbles/branchements = ${lb} dB, affaiblissement de propagation = ${L} dB. Puissance reçue ?`,
        answer: pr,
        tol: 0.001,
        unit: 'dBm',
        steps: `Pr = Pe + Ge + Gr − pertes − L = ${pe} + ${ge} + ${gr} − ${lb} − ${L} = **${pr} dBm**`,
      }
    },
  },
  {
    id: 'erlang',
    title: 'Trafic en Erlang',
    gen() {
      const a = rnd(20, 600)
      const d = pick([1, 1.5, 2, 3, 4, 5])
      const I = (a * d) / 60
      return {
        prompt: `Une cellule écoule ${a} appels par heure d'une durée moyenne de ${String(d).replace('.', ',')} min. Intensité du trafic ?`,
        answer: r2(I),
        tol: 0.01,
        unit: 'Erl',
        steps: `I = A × D / 60 = ${a} × ${d} / 60 = **${r2(I)} Erlang**`,
      }
    },
  },
  {
    id: 'tdma',
    title: 'Canaux GSM',
    gen() {
      const trx = rnd(1, 12)
      const sig = pick([1, 2])
      const voice = trx * 8 - sig
      return {
        prompt: `Une cellule GSM a ${trx} TRX ; ${sig} intervalle(s) de temps sont réservés à la signalisation. Combien de communications simultanées (plein débit) ?`,
        answer: voice,
        tol: 0,
        steps: `Chaque TRX porte une trame TDMA de 8 IT : ${trx} × 8 = ${trx * 8} IT.
On retire ${sig} IT de signalisation : **${voice} communications**.`,
      }
    },
  },
  {
    id: 'shannon',
    title: 'Capacité de Shannon',
    gen() {
      const w = pick([3100, 50_000, 200_000, 1_000_000, 2_000_000, 5_000_000, 20_000_000])
      const db = pick([10, 20, 25, 30, 35, 40])
      const sn = 10 ** (db / 10)
      const C = w * log2(1 + sn)
      const fmt = (x: number) => (x >= 1e6 ? `${r2(x / 1e6)} Mb/s` : `${r2(x / 1e3)} kb/s`)
      return {
        prompt: `Bande passante ${w >= 1e6 ? `${w / 1e6} MHz` : `${w / 1e3} kHz`}, S/B = ${db} dB. Capacité maximale en kb/s ?`,
        answer: r2(C / 1000),
        tol: 0.01,
        unit: 'kb/s',
        steps: `S/B = 10^(${db}/10) = ${r2(sn)}
C = W log₂(1 + S/B) = ${w} × log₂(${r2(1 + sn)}) = ${w} × ${r2(log2(1 + sn))} ≈ **${fmt(C)}**`,
      }
    },
  },
  {
    id: 'debit',
    title: 'Débit d\'une source vidéo',
    gen() {
      const wpx = pick([320, 450, 640, 720])
      const hpx = pick([240, 480, 500, 576])
      const lv = pick([2, 16, 32, 64, 256])
      const fps = pick([24, 25, 30])
      const b = log2(lv)
      const D = wpx * hpx * b * fps
      return {
        prompt: `Image ${wpx} × ${hpx} pixels, ${lv} niveaux par pixel, ${fps} images/s. Débit en Mb/s ?`,
        answer: r2(D / 1e6),
        tol: 0.01,
        unit: 'Mb/s',
        steps: `${lv} niveaux → log₂ ${lv} = ${b} bits par pixel.
D = ${wpx} × ${hpx} × ${b} × ${fps} = ${D} b/s = **${r2(D / 1e6)} Mb/s**`,
      }
    },
  },
  {
    id: 'paging',
    title: 'Traduction d\'adresse paginée',
    gen() {
      const size = pick([256, 512, 1024])
      const pages = 8
      const table = Array.from({ length: pages }, () => ({ f: rnd(0, 7), p: Math.random() < 0.6 }))
      const addr = rnd(0, size * (pages + 1) - 1)
      const pg = Math.floor(addr / size)
      const d = addr % size
      const tableTxt = table.map((e, i) => `${i}→${e.p ? e.f : '—'}`).join(' · ')
      let answer: string | number
      let end: string
      if (pg >= pages) {
        answer = 'erreur'
        end = `La page ${pg} n'existe pas (table de 0 à 7) → **erreur d'adressage**.`
      } else if (!table[pg].p) {
        answer = 'defaut'
        end = `La page ${pg} n'est pas présente → **défaut de page**.`
      } else {
        answer = table[pg].f * size + d
        end = `Cadre ${table[pg].f} → ${table[pg].f} × ${size} + ${d} = **${answer}**.`
      }
      return {
        prompt: `Pages de ${size} mots. Table (page→cadre, — = absente) : ${tableTxt}. Adresse physique de l'adresse virtuelle ${addr} ?`,
        answer,
        tol: 0,
        hint: 'un nombre, ou « défaut » / « erreur »',
        steps: `p = ${addr} div ${size} = ${pg} ; d = ${addr} mod ${size} = ${d}.
${end}`,
      }
    },
  },
  {
    id: 'sched',
    title: 'Ordonnancement FIFO',
    gen() {
      const n = 4
      let t = 0
      const ps = Array.from({ length: n }, (_, i) => {
        t += i === 0 ? 0 : rnd(0, 3)
        return { name: `P${i + 1}`, arr: t, ex: rnd(1, 7) }
      })
      let clock = 0
      const rows = ps.map((p) => {
        const start = Math.max(clock, p.arr)
        const end = start + p.ex
        clock = end
        return { ...p, end, resp: end - p.arr, wait: end - p.arr - p.ex }
      })
      const avg = r2(rows.reduce((s, r) => s + r.wait, 0) / n)
      return {
        prompt: `FIFO : ${ps.map((p) => `${p.name} (arrivée ${p.arr}, durée ${p.ex})`).join(', ')}. Temps d'attente moyen ?`,
        answer: avg,
        tol: 0.01,
        steps: `| | ${rows.map((r) => r.name).join(' | ')} |
|---|${rows.map(() => '---').join('|')}|
| Fin | ${rows.map((r) => r.end).join(' | ')} |
| Réponse = fin − arrivée | ${rows.map((r) => r.resp).join(' | ')} |
| Attente = réponse − durée | ${rows.map((r) => r.wait).join(' | ')} |
Moyenne = ${rows.map((r) => r.wait).join(' + ')} / ${n} = **${avg}**`,
      }
    },
  },
]

export const calcDefs: Record<string, CalcDef> = Object.fromEntries(defs.map((d) => [d.id, d]))

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '')
    .replace(',', '.')

/** Vérifie une réponse saisie. */
export function checkCalc(q: CalcQ, input: string): boolean {
  const v = norm(input)
  if (typeof q.answer === 'number') {
    const x = parseFloat(v.replace(/[^\d.\-e]/g, ''))
    if (Number.isNaN(x)) return false
    const tol = q.tol ?? 0.01
    if (tol === 0) return Math.abs(x - q.answer) < 1e-9
    return Math.abs(x - q.answer) <= Math.max(Math.abs(q.answer) * tol, 0.011)
  }
  const a = norm(q.answer)
  if (a === 'defaut') return v.startsWith('defaut')
  if (a === 'erreur') return v.startsWith('erreur')
  return v === a || v === a.replace('/', '')
}
