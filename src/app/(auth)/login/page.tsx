'use client'

import { getSession, signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.error) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }

    const session = await getSession()
    router.push(session?.user.role === 'coach' ? '/coach/dashboard' : '/portal/home')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0b0c0a',
      }}
    >
      <div style={{ width: '100%', maxWidth: '400px', padding: '0 20px' }}>
        <div
          style={{
            background: '#131410',
            border: '1px solid #2c2e24',
            borderRadius: '16px',
            padding: '36px 32px',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div
              style={{
                fontFamily: 'Bricolage Grotesque,sans-serif',
                fontSize: '32px',
                fontWeight: 800,
                color: '#c8f03c',
              }}
            >
              YBB
            </div>
            <div style={{ fontSize: '14px', color: '#9a9680', marginTop: '4px' }}>Sign in to your account</div>
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '16px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#9a9680',
                  marginBottom: '7px',
                  fontWeight: 600,
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                required
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#1a1c16',
                  border: '1px solid #3a3c30',
                  borderRadius: '9px',
                  color: '#f2efe6',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '11px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#9a9680',
                  marginBottom: '7px',
                  fontWeight: 600,
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  background: '#1a1c16',
                  border: '1px solid #3a3c30',
                  borderRadius: '9px',
                  color: '#f2efe6',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </div>

            {error && (
              <div
                style={{
                  background: 'rgba(240,72,72,0.1)',
                  border: '1px solid rgba(240,72,72,0.3)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  color: '#f04848',
                  fontSize: '13px',
                  marginBottom: '16px',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px',
                background: loading ? '#9a9680' : '#c8f03c',
                color: '#0b0c0a',
                border: 'none',
                borderRadius: '9px',
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <a href="/" style={{ fontSize: '12px', color: '#545048', textDecoration: 'none' }}>
              ← Back to home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

