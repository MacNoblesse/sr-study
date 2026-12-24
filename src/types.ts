// Modèle de contenu d'une matière.
// Le texte des sections utilise un mini-markdown : **gras**, ==surligné==, `code`,
// listes "- ", blocs ``` ```, tableaux "| a | b |", et [[schema:id]] pour insérer un schéma.

export type Semester = 'S5' | 'S6'

export interface Section {
  h: string
  body: string
}

export interface Chapter {
  id: string
  title: string
  /** Une phrase : de quoi parle le chapitre. */
  intro: string
  sections: Section[]
  /** Points à retenir absolument (affichés surlignés). */
  keys: string[]
  /** 'base' : notion générale du cours ; sinon point tiré des épreuves. */
  kind?: 'base' | 'exam'
}

/** Carte question/réponse. */
export type Flash = [q: string, a: string]

export interface Qcm {
  q: string
  o: string[]
  /** Index de la bonne réponse, ou liste si plusieurs. */
  a: number | number[]
  /** Explication courte. */
  e: string
}

export interface OpenQ {
  q: string
  pts: number
  /** Corrigé modèle (mini-markdown). */
  model: string
  /** Points clés attendus par le correcteur. */
  keys: string[]
}

export interface TrueFalse {
  s: string
  v: boolean
  why: string
}

export interface OrderGame {
  title: string
  items: string[]
}

export interface ExamPattern {
  /** Ex. « Examen juin 2022 » */
  src: string
  /** Ce qui est demandé, résumé. */
  what: string
}

export interface Subject {
  id: string
  title: string
  short: string
  semester: Semester
  ue: string
  /** Mots-clés affichés sur la carte de la matière. */
  tags: string[]
  /** Format habituel de l'épreuve à l'IAI. */
  format: string
  /** Ce qui tombe dans les vraies épreuves IAI. */
  patterns: ExamPattern[]
  chapters: Chapter[]
  flash: Flash[]
  qcm: Qcm[]
  open: OpenQ[]
  pairs: [string, string][]
  order: OrderGame[]
  tf: TrueFalse[]
  /** Exercices de calcul générés (ids définis dans games/calc.ts). */
  calc?: string[]
}

/** Notions générales ajoutées à une matière (fiches de base + exercices). */
export interface BasePack {
  chapters: Chapter[]
  flash: Flash[]
  qcm: Qcm[]
  tf?: TrueFalse[]
  pairs?: [string, string][]
}
