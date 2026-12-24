import { useSyncExternalStore } from 'react'
import { review, type CardState, type Grade } from './srs'

// Toute la progression tient dans un seul objet, sauvegardé localement
// et synchronisé (si connecté) via Supabase. Chaque entrée porte un horodatage `t`
// pour fusionner proprement entre le PC et le téléphone.

export interface QuizStat {
  seen: number
  ok: number
  t: number
}
export interface ExamResult {
  id: string
  sid: string
  score: number
  date: number
}
export interface Progress {
  v: 1
  cards: Record<string, CardState>
  quiz: Record<string, QuizStat>
  read: Record<string, number>
  open: Record<string, { self: number; t: number }>
  exams: ExamResult[]
  games: Record<string, { best: number; t: number }>
  t: number
}

const KEY = 'sr3-progress-v1'

function empty(): Progress {
  return { v: 1, cards: {}, quiz: {}, read: {}, open: {}, exams: [], games: {}, t: 0 }
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...empty(), ...JSON.parse(raw) }
  } catch {
    /* stockage indisponible : on démarre à vide */
  }
  return empty()
}

let state: Progress = load()
const listeners = new Set<() => void>()
const changeHooks = new Set<(p: Progress) => void>()

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

function commit(mut: (d: Progress) => void) {
  const next: Progress = structuredClone(state)
  mut(next)
  next.t = Date.now()
  state = next
  emit()
  changeHooks.forEach((h) => h(state))
}

export function getProgress() {
  return state
}

export function onLocalChange(fn: (p: Progress) => void) {
  changeHooks.add(fn)
  return () => changeHooks.delete(fn)
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )
}

/** Hash court et stable d'un texte (pour identifier une carte sans dépendre de l'ordre). */
export function hid(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export const cardId = (sid: string, q: string) => `${sid}:${hid(q)}`

export function gradeCard(id: string, g: Grade) {
  commit((d) => {
    d.cards[id] = review(d.cards[id], g)
  })
}

export function recordQuiz(sid: string, seen: number, ok: number) {
  commit((d) => {
    const s = d.quiz[sid] ?? { seen: 0, ok: 0, t: 0 }
    d.quiz[sid] = { seen: s.seen + seen, ok: s.ok + ok, t: Date.now() }
  })
}

export function markRead(key: string) {
  if (state.read[key]) return
  commit((d) => {
    d.read[key] = Date.now()
  })
}

export function rateOpen(key: string, self: number) {
  commit((d) => {
    d.open[key] = { self, t: Date.now() }
  })
}

export function recordExam(sid: string, score: number) {
  commit((d) => {
    d.exams.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, sid, score, date: Date.now() })
    d.exams = d.exams.slice(-200)
  })
}

export function recordGame(key: string, score: number) {
  commit((d) => {
    const prev = d.games[key]
    if (!prev || score > prev.best) d.games[key] = { best: score, t: Date.now() }
  })
}

export function resetProgress() {
  commit((d) => {
    Object.assign(d, empty())
  })
}

function mergeRec<T extends { t: number }>(a: Record<string, T>, b: Record<string, T>) {
  const out: Record<string, T> = { ...a }
  for (const [k, v] of Object.entries(b)) if (!out[k] || v.t > out[k].t) out[k] = v
  return out
}

/** Fusionne deux progressions : pour chaque entrée, la plus récente gagne. */
export function merge(a: Progress, b: Progress): Progress {
  const read: Record<string, number> = { ...a.read }
  for (const [k, v] of Object.entries(b.read ?? {})) read[k] = Math.max(read[k] ?? 0, v)
  const ids = new Set<string>()
  const exams = [...(a.exams ?? []), ...(b.exams ?? [])].filter((e) => !ids.has(e.id) && ids.add(e.id))
  exams.sort((x, y) => x.date - y.date)
  return {
    v: 1,
    cards: mergeRec(a.cards ?? {}, b.cards ?? {}),
    quiz: mergeRec(a.quiz ?? {}, b.quiz ?? {}),
    open: mergeRec(a.open ?? {}, b.open ?? {}),
    games: mergeRec(a.games ?? {}, b.games ?? {}),
    read,
    exams: exams.slice(-200),
    t: Math.max(a.t ?? 0, b.t ?? 0),
  }
}

/** Remplace l'état local par la fusion avec une progression distante (sans relancer la synchro). */
export function applyRemote(remote: Progress) {
  state = merge(state, remote)
  emit()
}

// ---------- Préférences (thème, objectif) ----------
export type Theme = 'auto' | 'light' | 'dark'
const PKEY = 'sr3-prefs'
export interface Prefs {
  theme: Theme
  semester: 'S5' | 'S6' | 'all'
}
let prefs: Prefs = (() => {
  try {
    return { theme: 'auto', semester: 'all', ...JSON.parse(localStorage.getItem(PKEY) || '{}') }
  } catch {
    return { theme: 'auto', semester: 'all' }
  }
})()
const plist = new Set<() => void>()
export function setPrefs(p: Partial<Prefs>) {
  prefs = { ...prefs, ...p }
  try {
    localStorage.setItem(PKEY, JSON.stringify(prefs))
  } catch {
    /* ignore */
  }
  plist.forEach((l) => l())
}
export function usePrefs() {
  return useSyncExternalStore(
    (l) => {
      plist.add(l)
      return () => plist.delete(l)
    },
    () => prefs,
  )
}
