import type { ReactNode } from 'react'

// Petites primitives SVG partagées par tous les schémas.
// Les couleurs viennent des classes CSS (d-*) pour suivre le thème clair/sombre.

export type Tone = 'n' | 'a' | 'b' | 'c' | 'd' | 'e' | 'h'

export function Svg({ w, h, children, label }: { w: number; h: number; children: ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="dia">
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="d-arrowhead" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

export function Box({
  x, y, w, h, t, sub, tone = 'n', r = 10, fs = 14,
}: { x: number; y: number; w: number; h: number; t: string; sub?: string; tone?: Tone; r?: number; fs?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} className={`d-box d-${tone}`} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -4 : 5)} textAnchor="middle" className="d-t" fontSize={fs}>
        {t}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" className="d-s" fontSize={11}>
          {sub}
        </text>
      )}
    </g>
  )
}

export function Line({ x1, y1, x2, y2, arrow = true, dash = false, both = false }: { x1: number; y1: number; x2: number; y2: number; arrow?: boolean; dash?: boolean; both?: boolean }) {
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      className={dash ? 'd-line d-dash' : 'd-line'}
      markerEnd={arrow ? 'url(#ar)' : undefined}
      markerStart={both ? 'url(#ar)' : undefined}
    />
  )
}

export function Txt({ x, y, t, a = 'middle', s = 12, cls = 'd-s' }: { x: number; y: number; t: string; a?: 'start' | 'middle' | 'end'; s?: number; cls?: string }) {
  return (
    <text x={x} y={y} textAnchor={a} fontSize={s} className={cls}>
      {t}
    </text>
  )
}

export function Fig({ cap, children }: { cap: string; children: ReactNode }) {
  return (
    <figure className="fig">
      {children}
      <figcaption>{cap}</figcaption>
    </figure>
  )
}
