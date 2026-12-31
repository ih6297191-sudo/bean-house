import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Eye, EyeOff, LoaderCircle, X } from 'lucide-react'
import SafeImage from './SafeImage'
import useModalAccessibility from '../hooks/useModalAccessibility'
import { publicAsset } from '../utils/assets'

export default function LoginModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const submitTimer = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  useModalAccessibility(open, onClose, dialogRef)

  useEffect(() => {
    if (open) {
      setEmail('')
      setPassword('')
      setRemember(true)
      setShowPassword(false)
      setErrors({})
      setStatus(null)
      setLoading(false)
    } else {
      window.clearTimeout(submitTimer.current)
      setLoading(false)
    }
    return () => window.clearTimeout(submitTimer.current)
  }, [open])

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!password) nextErrors.password = 'Enter your password.'
    else if (password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    setErrors(nextErrors)
    setStatus(null)
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    submitTimer.current = window.setTimeout(() => {
      setLoading(false)
      setStatus({
        type: 'success',
        message: 'Demo complete. No account was signed in; authentication is not connected.',
      })
    }, 650)
  }

  return (
    <AnimatePresence>
      {open && <motion.div
        className="login-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : .2 }}
        onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      >
        <motion.section
          ref={dialogRef}
          className="login-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
          tabIndex={-1}
          initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18, scale: shouldReduceMotion ? 1 : .985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          transition={{ duration: shouldReduceMotion ? 0 : .24, ease: 'easeOut' }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="login-visual">
            <SafeImage src={publicAsset('/images/products/item-01.jpg')} alt="An espresso cup in warm, cinematic light" />
            <div className="login-visual-overlay" />
            <div className="login-visual-brand"><span className="brand-mark">BH</span><span>BEAN HOUSE</span></div>
            <div className="login-visual-caption"><p className="eyebrow light">A ritual worth returning to</p><p>Good coffee. A quieter moment. Always yours.</p></div>
          </div>
          <div className="login-content">
            <button className="login-close" onClick={onClose} aria-label="Close sign in"><X size={20} /></button>
            <div className="login-mobile-brand"><span className="brand-mark">BH</span><span>BEAN HOUSE</span></div>
            <p className="eyebrow">Your place at the House</p>
            <h2 id="login-title">Welcome back to your coffee ritual.</h2>
            <p className="login-intro">Sign in to keep your favorite moments close.</p>
            <form className="login-form" noValidate onSubmit={submit}>
              <label htmlFor="login-email">Email address</label>
              <input id="login-email" type="email" autoComplete="email" value={email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'login-email-error' : undefined} onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: '' })) }} />
              {errors.email && <p className="login-field-error" id="login-email-error" role="alert">{errors.email}</p>}
              <label htmlFor="login-password">Password</label>
              <div className={`login-password-wrap${errors.password ? ' invalid' : ''}`}>
                <input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'login-password-error' : undefined} onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: '' })) }} />
                <button type="button" className="password-visibility" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
              {errors.password && <p className="login-field-error" id="login-password-error" role="alert">{errors.password}</p>}
              <div className="login-options">
                <label className="remember-option"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Remember me</span></label>
                <button type="button" className="login-text-button" onClick={() => setStatus({ type: 'info', message: 'Password recovery is not available in this frontend demo.' })}>Forgot password?</button>
              </div>
              <button className="button primary login-submit" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="login-spinner" size={17} /> Signing in...</> : 'Sign in'}</button>
              {status && <p className={`login-status ${status.type}`} role="status">{status.message}</p>}
            </form>
            <p className="login-signup">New to the House? <button type="button" className="login-text-button" onClick={() => setStatus({ type: 'info', message: 'Account creation is not connected in this frontend demo.' })}>Create an account</button></p>
            <p className="login-demo-note">Demo interface only. No account or authentication is created.</p>
          </div>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  )
}
