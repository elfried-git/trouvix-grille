import { FormEvent, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import '../App.css'

type FormValues = {
  firstName: string
  lastName: string
  email: string
  password: string
  terms: boolean
}

type FieldName = keyof FormValues
type FormErrors = Partial<Record<FieldName, string>>

const initialValues: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  terms: false,
}

function validateField(name: FieldName, value: string | boolean) {
  if (name === 'firstName' && String(value).trim().length < 2) {
    return 'Indiquez votre prénom.'
  }
  if (name === 'lastName' && String(value).trim().length < 2) {
    return 'Indiquez votre nom.'
  }
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
    return 'Saisissez une adresse e-mail valide.'
  }
  if (name === 'password') {
    const password = String(value)
    if (password.length < 8) return 'Utilisez au moins 8 caractères.'
    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      return 'Ajoutez une majuscule et un chiffre.'
    }
  }
  if (name === 'terms' && value !== true) {
    return 'Votre accord est nécessaire pour continuer.'
  }
  return ''
}

export default function Home() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [showLegal, setShowLegal] = useState(false)

  const passwordChecks = [
    values.password.length >= 8,
    /[A-Z]/.test(values.password) && /[a-z]/.test(values.password),
    /[0-9]/.test(values.password),
    /[^A-Za-z0-9]/.test(values.password),
  ]
  const passwordScore = passwordChecks.filter(Boolean).length
  const strengthLabels = ['', 'Fragile', 'À renforcer', 'Solide', 'Excellent']

  function updateField(name: FieldName, value: string | boolean) {
    setValues((current) => ({ ...current, [name]: value }))
    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
    }
  }

  function handleBlur(name: FieldName) {
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, values[name]) }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    ;(Object.keys(values) as FieldName[]).forEach((name) => {
      const error = validateField(name, values[name])
      if (error) nextErrors[name] = error
    })

    setTouched({ firstName: true, lastName: true, email: true, password: true, terms: true })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 850))
    setIsSubmitting(false)
    setIsComplete(true)
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsComplete(false)
    setShowPassword(false)
  }

  return (
    <main className="signup-page">
      <section className="story-panel" aria-label="Présentation de Maison Élan">
        <div className="ambient-glow" />
        <div className="arch arch-outer" aria-hidden="true">
          <div className="arch arch-middle">
            <div className="arch arch-inner">
              <Sparkles size={28} strokeWidth={1} />
            </div>
          </div>
        </div>

        <header className="brand">
          <span className="brand-mark" aria-hidden="true">É</span>
          <span className="brand-name">Maison Élan</span>
        </header>

        <div className="story-copy">
          <p className="eyebrow light"><span /> Le cercle privé</p>
          <h1>L’art de vivre,<br /><em>en toute confiance.</em></h1>
          <p className="story-description">
            Rejoignez une communauté choisie et profitez d’expériences singulières, pensées pour vous.
          </p>
        </div>

        <footer className="story-footer">
          <div className="member-avatars" aria-hidden="true">
            <span>AM</span><span>JL</span><span>SC</span>
          </div>
          <p>Déjà <strong>2 400 membres</strong><br />dans notre cercle</p>
          <div className="edition">Édition<br />2026</div>
        </footer>
      </section>

      <section className="form-panel">
        <div className="mobile-brand brand">
          <span className="brand-mark" aria-hidden="true">É</span>
          <span className="brand-name">Maison Élan</span>
        </div>

        <div className={`form-container ${isComplete ? 'is-complete' : ''}`}>
          {isComplete ? (
            <div className="success-state" role="status" aria-live="polite">
              <div className="success-icon"><Check size={30} strokeWidth={1.6} /></div>
              <p className="eyebrow"><span /> Inscription confirmée</p>
              <h2>Bienvenue<br /><em>{values.firstName}.</em></h2>
              <p className="success-message">
                Votre place dans le cercle est réservée. Un message de confirmation vient d’être préparé pour <strong>{values.email}</strong>.
              </p>
              <div className="next-step">
                <span>01</span>
                <div>
                  <strong>Votre espace vous attend</strong>
                  <p>Notre équipe vous accompagnera pour vos premiers pas.</p>
                </div>
              </div>
              <button className="primary-button" type="button" onClick={() => setIsComplete(false)}>
                Modifier mes informations <ArrowLeft size={18} />
              </button>
              <button className="text-button" type="button" onClick={resetForm}>Créer un autre compte</button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <p className="eyebrow"><span /> Votre espace personnel</p>
                <h2>Entrez dans <em>le cercle.</em></h2>
                <p>Quelques détails suffisent pour commencer.</p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="name-row">
                  <div className={`field ${errors.firstName ? 'has-error' : ''}`}>
                    <label htmlFor="firstName">Prénom</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      placeholder="Camille"
                      value={values.firstName}
                      onChange={(event) => updateField('firstName', event.target.value)}
                      onBlur={() => handleBlur('firstName')}
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                    />
                    {errors.firstName && <span className="field-error" id="firstName-error">{errors.firstName}</span>}
                  </div>
                  <div className={`field ${errors.lastName ? 'has-error' : ''}`}>
                    <label htmlFor="lastName">Nom</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Martin"
                      value={values.lastName}
                      onChange={(event) => updateField('lastName', event.target.value)}
                      onBlur={() => handleBlur('lastName')}
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                    />
                    {errors.lastName && <span className="field-error" id="lastName-error">{errors.lastName}</span>}
                  </div>
                </div>

                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email">Adresse e-mail</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="camille@exemple.fr"
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
                </div>

                <div className={`field password-field ${errors.password ? 'has-error' : ''}`}>
                  <label htmlFor="password">Mot de passe</label>
                  <div className="password-input">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="8 caractères minimum"
                      value={values.password}
                      onChange={(event) => updateField('password', event.target.value)}
                      onBlur={() => handleBlur('password')}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby="password-hint password-error"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                  <div className="password-meta" id="password-hint">
                    <div className="strength-bars" aria-hidden="true">
                      {[1, 2, 3, 4].map((level) => (
                        <span key={level} className={level <= passwordScore ? `active score-${passwordScore}` : ''} />
                      ))}
                    </div>
                    <span>{values.password ? strengthLabels[passwordScore] : '8 caractères, 1 majuscule, 1 chiffre'}</span>
                  </div>
                  {errors.password && <span className="field-error" id="password-error">{errors.password}</span>}
                </div>

                <div className="terms-block">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={values.terms}
                      onChange={(event) => updateField('terms', event.target.checked)}
                      onBlur={() => handleBlur('terms')}
                      aria-invalid={Boolean(errors.terms)}
                    />
                    <span className="custom-checkbox" aria-hidden="true"><Check size={13} strokeWidth={2.5} /></span>
                    <span>J’accepte les <button type="button" className="legal-link" onClick={() => setShowLegal((visible) => !visible)} aria-expanded={showLegal}>conditions d’utilisation</button> et la politique de confidentialité.</span>
                  </label>
                  {showLegal && (
                    <p className="legal-note">Vos informations servent uniquement à créer votre espace et à vous contacter au sujet de votre inscription. Elles ne sont jamais revendues.</p>
                  )}
                  {errors.terms && <span className="field-error">{errors.terms}</span>}
                </div>

                <button className="primary-button submit-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <><span className="spinner" /> Création en cours…</> : <>Créer mon compte <ArrowRight size={19} /></>}
                </button>
              </form>

              <div className="privacy-note">
                <LockKeyhole size={14} />
                <span>Vos données sont chiffrées et restent confidentielles.</span>
              </div>
              <div className="support-note">
                <ShieldCheck size={17} />
                <span>Une question ? <a href="mailto:bonjour@maisonelan.fr">Notre équipe vous répond.</a></span>
              </div>
            </>
          )}
        </div>

        <span className="form-panel-index" aria-hidden="true">MÉ — 01</span>
      </section>
    </main>
  )
}
