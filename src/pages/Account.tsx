import { useState } from 'react'
import { resetProgress, setPrefs, usePrefs, type Theme } from '../lib/store'
import { hasBuildConfig, saveConfig, sendCode, signOut, syncNow, useSync, verifyCode } from '../lib/sync'

export default function Account() {
  const sync = useSync()
  const { theme } = usePrefs()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [url, setUrl] = useState('')
  const [key, setKey] = useState('')

  const run = async (f: () => Promise<void>) => {
    setBusy(true)
    setErr('')
    try {
      await f()
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const themes: [Theme, string][] = [
    ['auto', 'Comme l\'appareil'],
    ['light', 'Clair'],
    ['dark', 'Sombre'],
  ]

  return (
    <div className="page narrow stack">
      <h1>Compte et réglages</h1>

      <section className="card stack">
        <h2>Synchronisation PC et téléphone</h2>
        {!sync.configured ? (
          <>
            <p>
              Pour retrouver ta progression sur tous tes appareils, colle ici l'adresse et la clé publique (anon) de ton projet Supabase gratuit. Le fichier <code className="kbd">DEPLOIEMENT.md</code> explique comment les obtenir.
            </p>
            <label className="field">
              <span>Adresse du projet</span>
              <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://xxxx.supabase.co" />
            </label>
            <label className="field">
              <span>Clé publique (anon)</span>
              <input type="text" value={key} onChange={(e) => setKey(e.target.value)} placeholder="eyJhbGciOi…" />
            </label>
            <div>
              <button className="btn primary" disabled={!url || !key} onClick={() => saveConfig(url, key)}>
                Enregistrer
              </button>
            </div>
            <p className="small muted">Sans synchronisation, tout fonctionne quand même et reste enregistré sur cet appareil.</p>
          </>
        ) : sync.session ? (
          <>
            <p>
              Connecté en tant que <strong>{sync.session.user.email}</strong>.
            </p>
            <p className="small muted">
              {sync.status === 'syncing'
                ? 'Synchronisation en cours…'
                : sync.status === 'offline'
                  ? 'Hors ligne : la synchronisation reprendra dès le retour du réseau.'
                  : sync.last
                    ? `Dernière synchronisation : ${new Date(sync.last).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`
                    : 'Prêt.'}
            </p>
            {sync.error && <p className="notice err">{sync.error}</p>}
            <div className="row">
              <button className="btn primary" onClick={() => run(syncNow)} disabled={busy}>
                Synchroniser maintenant
              </button>
              <button className="btn" onClick={() => run(signOut)}>
                Se déconnecter
              </button>
            </div>
          </>
        ) : (
          <>
            <p>Connecte-toi avec ton adresse e-mail : tu recevras un lien de connexion. Fais-le une fois sur le PC et une fois sur le téléphone, avec la même adresse.</p>
            {!sent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  run(async () => {
                    await sendCode(email.trim())
                    setSent(true)
                  })
                }}
              >
                <label className="field">
                  <span>Adresse e-mail</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                </label>
                <button className="btn primary" disabled={busy || !email}>
                  Recevoir le lien
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  run(() => verifyCode(email.trim(), code.trim()))
                }}
              >
                <p className="notice">
                  E-mail envoyé à <strong>{email.trim()}</strong>. Ouvre-le <strong>sur cet appareil</strong> et touche le lien : tu reviens ici, connecté. Pense à regarder dans les spams.
                </p>
                <label className="field">
                  <span>Ou, si l'e-mail contient un code, saisis-le</span>
                  <input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} maxLength={8} style={{ fontFamily: 'var(--f-mono)', letterSpacing: '0.3em' }} />
                </label>
                <div className="row">
                  <button className="btn primary" disabled={busy || code.length < 6}>
                    Se connecter
                  </button>
                  <button type="button" className="btn ghost" onClick={() => setSent(false)}>
                    Changer d'adresse
                  </button>
                </div>
              </form>
            )}
            {err && <p className="notice err">{err}</p>}
            {!err && sync.error && <p className="notice err">{sync.error}</p>}
            {!hasBuildConfig() && (
              <button
                className="btn ghost small"
                onClick={() => {
                  localStorage.removeItem('sr3-supabase')
                  location.reload()
                }}
              >
                Changer de projet Supabase
              </button>
            )}
          </>
        )}
      </section>

      <section className="card stack">
        <h2>Apparence</h2>
        <div className="seg" role="group" aria-label="Thème">
          {themes.map(([v, l]) => (
            <button key={v} aria-pressed={theme === v} onClick={() => setPrefs({ theme: v })}>
              {l}
            </button>
          ))}
        </div>
      </section>

      <section className="card stack">
        <h2>Installer l'appli</h2>
        <p>
          Sur le téléphone (Chrome) : menu ⋮ puis <strong>Ajouter à l'écran d'accueil</strong>. Sur le PC (Chrome ou Edge) : icône d'installation dans la barre d'adresse. Une fois ouverte une première fois, l'appli marche sans connexion.
        </p>
      </section>

      <section className="card stack">
        <h2>Remettre à zéro</h2>
        <p className="muted">Efface la progression enregistrée sur cet appareil. Si tu es connecté, celle du compte reviendra à la prochaine synchronisation.</p>
        <div>
          <button
            className="btn"
            onClick={() => {
              if (window.confirm('Effacer toute la progression ? Cette action est définitive.')) resetProgress()
            }}
          >
            Effacer ma progression
          </button>
        </div>
      </section>
    </div>
  )
}
