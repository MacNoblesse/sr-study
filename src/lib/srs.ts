// Répétition espacée simplifiée (inspirée de SM-2).
// Chaque carte garde un intervalle en jours et une facilité.

export interface CardState {
  /** Intervalle actuel en jours (0 = nouvelle / à revoir aujourd'hui). */
  iv: number
  /** Facilité (1.3 à 3). */
  ef: number
  /** Prochaine échéance, timestamp ms. */
  due: number
  /** Nombre de révisions. */
  n: number
  /** Dernière mise à jour (pour la fusion entre appareils). */
  t: number
}

export type Grade = 0 | 1 | 2 // 0 = raté, 1 = hésité, 2 = su

const DAY = 86_400_000

export function review(prev: CardState | undefined, g: Grade, now = Date.now()): CardState {
  const s: CardState = prev ? { ...prev } : { iv: 0, ef: 2.5, due: now, n: 0, t: now }
  if (g === 0) {
    s.iv = 0
    s.ef = Math.max(1.3, s.ef - 0.2)
    s.due = now + 10 * 60_000 // revoir dans 10 min
  } else {
    if (s.iv === 0) s.iv = g === 2 ? 1 : 0.5
    else if (s.iv < 1.5) s.iv = g === 2 ? 3 : 1
    else s.iv = Math.round(s.iv * (g === 2 ? s.ef : 1.2) * 10) / 10
    s.ef = Math.min(3, Math.max(1.3, s.ef + (g === 2 ? 0.1 : -0.15)))
    s.due = now + s.iv * DAY
  }
  s.n += 1
  s.t = now
  return s
}

/** Niveau de maîtrise d'une carte entre 0 et 1. */
export function cardMastery(s: CardState | undefined): number {
  if (!s) return 0
  if (s.iv >= 21) return 1
  if (s.iv >= 7) return 0.8
  if (s.iv >= 3) return 0.6
  if (s.iv >= 1) return 0.4
  return s.n > 0 ? 0.15 : 0
}
