import { createClient, type SupabaseClient, type Session } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { applyRemote, getProgress, merge, onLocalChange, type Progress } from './store'

// Synchronisation via Supabase (gratuit).
// La configuration vient du build (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)
// ou, à défaut, de l'écran Compte (sauvegardée sur l'appareil).

const CFG_KEY = 'sr3-supabase'

export interface SyncState {
  configured: boolean
  session: Session | null
  status: 'off' | 'idle' | 'syncing' | 'error' | 'offline'
  last: number
  error?: string
}

let client: SupabaseClient | null = null
let st: SyncState = { configured: false, session: null, status: 'off', last: 0 }
const subs = new Set<() => void>()
const set = (p: Partial<SyncState>) => {
  st = { ...st, ...p }
  subs.forEach((s) => s())
}

export function useSync() {
  return useSyncExternalStore(
    (l) => {
      subs.add(l)
      return () => subs.delete(l)
    },
    () => st,
  )
}

function readCfg(): { url: string; key: string } | null {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (url && key) return { url, key }
  try {
    const raw = localStorage.getItem(CFG_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return null
}

export const hasBuildConfig = () => !!import.meta.env.VITE_SUPABASE_URL

export function saveConfig(url: string, key: string) {
  try {
    localStorage.setItem(CFG_KEY, JSON.stringify({ url: url.trim(), key: key.trim() }))
  } catch {
    /* ignore */
  }
  init()
}

let timer: number | undefined
let wired = false

export function init() {
  const cfg = readCfg()
  if (!cfg) {
    set({ configured: false, status: 'off' })
    return
  }
  // flowType 'pkce' : le lien de l'e-mail revient avec ?code=… dans l'adresse, ce qui ne gêne
  // pas le HashRouter (contrairement aux jetons placés après le #).
  client = createClient(cfg.url, cfg.key, {
    auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce', detectSessionInUrl: true },
  })
  set({ configured: true })
  client.auth.getSession().then(({ data, error }) => {
    cleanUrl()
    if (error) {
      // Lien ouvert sur un autre appareil ou expiré.
      set({ session: null, status: 'error', error: 'Ce lien de connexion ne marche pas ici : redemande un lien depuis cet appareil et ouvre-le sur le même appareil.' })
      return
    }
    set({ session: data.session, status: data.session ? 'idle' : 'off' })
    if (data.session) pull()
  })
  client.auth.onAuthStateChange((_e, session) => {
    if (session) cleanUrl()
    const was = st.session
    set({ session, status: session ? 'idle' : 'off' })
    if (session && !was) pull()
  })
  if (wired) return
  wired = true
  onLocalChange(() => {
    if (!st.session) return
    window.clearTimeout(timer)
    timer = window.setTimeout(push, 2500)
  })
  window.addEventListener('online', () => st.session && pull())
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && st.session) pull()
  })
}

/** Adresse de l'appli sans la partie après le #, pour le lien de connexion. */
const appUrl = () => window.location.origin + window.location.pathname

/** Retire le ?code=… laissé par le lien de connexion. */
function cleanUrl() {
  if (!window.location.search.includes('code=')) return
  window.history.replaceState(null, '', appUrl() + window.location.hash)
}

/** Envoie l'e-mail de connexion : un lien (modèle par défaut de Supabase) ou un code (modèle personnalisé). */
export async function sendCode(email: string) {
  if (!client) throw new Error('Synchronisation non configurée')
  const { error } = await client.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: appUrl() } })
  if (error) throw error
}

export async function verifyCode(email: string, token: string) {
  if (!client) throw new Error('Synchronisation non configurée')
  const { error } = await client.auth.verifyOtp({ email, token, type: 'email' })
  if (error) throw error
}

export async function signOut() {
  await client?.auth.signOut()
}

async function pull() {
  if (!client || !st.session) return
  if (!navigator.onLine) return set({ status: 'offline' })
  set({ status: 'syncing' })
  const uid = st.session.user.id
  const { data, error } = await client.from('progress').select('data').eq('user_id', uid).maybeSingle()
  if (error) return set({ status: 'error', error: error.message })
  if (data?.data) applyRemote(data.data as Progress)
  await push()
}

export async function push() {
  if (!client || !st.session) return
  if (!navigator.onLine) return set({ status: 'offline' })
  set({ status: 'syncing' })
  const uid = st.session.user.id
  // Relire le distant juste avant d'écrire, pour ne rien écraser venant de l'autre appareil.
  const { data: cur } = await client.from('progress').select('data').eq('user_id', uid).maybeSingle()
  const merged = cur?.data ? merge(getProgress(), cur.data as Progress) : getProgress()
  const { error } = await client
    .from('progress')
    .upsert({ user_id: uid, data: merged, updated_at: new Date().toISOString() })
  if (error) return set({ status: 'error', error: error.message })
  applyRemote(merged)
  set({ status: 'idle', last: Date.now(), error: undefined })
}

export const syncNow = pull
