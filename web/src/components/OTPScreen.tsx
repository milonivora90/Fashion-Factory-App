import React, { useState, useEffect } from 'react'

// ─── Constants ────────────────────────────────────────────────────────────────

const AVENIR: React.CSSProperties = {
  fontFamily: "'Avenir Next', 'Avenir', -apple-system, system-ui, sans-serif",
}

const KEYPAD_HEIGHT = 265

const KEY_ROWS = [
  [{ k: '1', s: ''     }, { k: '2', s: 'ABC'  }, { k: '3', s: 'DEF'  }],
  [{ k: '4', s: 'GHI'  }, { k: '5', s: 'JKL'  }, { k: '6', s: 'MNO'  }],
  [{ k: '7', s: 'PQRS' }, { k: '8', s: 'TUV'  }, { k: '9', s: 'WXYZ' }],
  [{ k: '',  s: ''     }, { k: '0', s: '+'    }, { k: '⌫', s: ''     }],
]

// ─── Icons ────────────────────────────────────────────────────────────────────

function BackArrowIcon() {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
      <path
        d="M8 1L1 8L8 15"
        stroke="#2B2522" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
      <path
        d="M1 8H19"
        stroke="#2B2522" strokeWidth="1.5" strokeLinecap="round"
      />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M9.5 1.5L12.5 4.5M1 13L1.75 10L10.5 1.25C10.9142 0.835786 11.5858 0.835786 12 1.25L12.75 2C13.1642 2.41421 13.1642 3.08579 12.75 3.5L4 12.25L1 13Z"
        stroke="#575858" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

function ErrorCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="8" cy="8" r="7" fill="#F04438" />
      <path d="M8 4.5V8.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11" r="0.8" fill="#FFFFFF" />
    </svg>
  )
}

function BackspaceIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
      <path
        d="M9 1H20C20.5523 1 21 1.44772 21 2V14C21 14.5523 20.5523 15 20 15H9L1.5 8L9 1Z"
        stroke="#FFFFFF" strokeWidth="1.5"
      />
      <path
        d="M14.5 5.5L10.5 10.5M10.5 5.5L14.5 10.5"
        stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round"
      />
    </svg>
  )
}

// ─── iOS Dark Keypad ──────────────────────────────────────────────────────────

function IOSKeypad({ visible, onDigit, onDelete, onDone }: {
  visible: boolean
  onDigit: (d: string) => void
  onDelete: () => void
  onDone: () => void
}) {
  return (
    <div
      className="absolute left-0 right-0 bottom-0 z-50"
      style={{
        transform: visible ? 'translateY(0)' : 'translateY(110%)',
        transition: 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        backgroundColor: '#000000',
      }}
    >
      {/* Toolbar */}
      <div
        className="flex justify-end items-center"
        style={{
          height: 44,
          paddingRight: 12,
          backgroundColor: '#1C1C1E',
          borderBottom: '0.5px solid #38383A',
        }}
      >
        <button
          type="button"
          className="focus:outline-none"
          style={{ fontSize: 17, fontWeight: 600, color: '#007AFF', padding: '4px 8px' }}
          onMouseDown={(e) => { e.preventDefault(); onDone() }}
          tabIndex={-1}
        >
          Done
        </button>
      </div>

      {/* Key grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingBottom: 4 }}>
        {KEY_ROWS.map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 1 }}>
            {row.map(({ k, s }, ki) => (
              <button
                key={ki}
                type="button"
                className="flex-1 focus:outline-none select-none"
                style={{
                  height: 54,
                  backgroundColor: k && k !== '⌫' ? '#333336' : '#1C1C1E',
                  borderRadius: 5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: k ? 'pointer' : 'default',
                  userSelect: 'none',
                }}
                onMouseDown={(e) => {
                  e.preventDefault()
                  if (k === '⌫') onDelete()
                  else if (k) onDigit(k)
                }}
                tabIndex={-1}
              >
                {k === '⌫' ? (
                  <BackspaceIcon />
                ) : k ? (
                  <>
                    <span style={{ fontSize: 26, fontWeight: 300, color: '#FFFFFF', lineHeight: 1 }}>
                      {k}
                    </span>
                    {s && (
                      <span style={{ fontSize: 9, fontWeight: 600, color: '#FFFFFF', letterSpacing: 1.5, lineHeight: 1.5 }}>
                        {s}
                      </span>
                    )}
                  </>
                ) : null}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── OTP Box ──────────────────────────────────────────────────────────────────

function OTPBox({ digit, isActive, hasError }: {
  digit: string
  isActive: boolean
  hasError: boolean
}) {
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 8,
        border: `1px solid ${hasError ? '#F04438' : '#D5D3D3'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        flexShrink: 0,
      }}
    >
      {digit ? (
        <span style={{ fontSize: 18, fontWeight: 500, color: '#2B2522' }}>
          {digit}
        </span>
      ) : isActive ? (
        <div
          style={{
            width: 1.5,
            height: 20,
            backgroundColor: '#E52125',
            animation: 'otp-cursor-blink 1s step-end infinite',
          }}
        />
      ) : null}
    </div>
  )
}

// ─── OTPScreen ────────────────────────────────────────────────────────────────

interface OTPScreenProps {
  phone: string
  onBack: () => void
  onSuccess?: () => void
}

export default function OTPScreen({ phone, onBack, onSuccess }: OTPScreenProps) {
  const [otp, setOtp] = useState(['', '', '', ''])
  const [timer, setTimer] = useState(30)
  const [timerRunning, setTimerRunning] = useState(true)
  const [keypadOpen, setKeypadOpen] = useState(true)

  const isComplete = otp.every(d => d !== '')
  const canResend = !timerRunning

  // Countdown timer
  useEffect(() => {
    if (!timerRunning) return
    if (timer === 0) {
      setTimerRunning(false)
      return
    }
    const t = setInterval(() => setTimer(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [timer, timerRunning])

  const formatTimer = (s: number) => `00:${String(s).padStart(2, '0')}`

  const handleDigit = (d: string) => {
    const idx = otp.findIndex(v => v === '')
    if (idx === -1) return
    const next = [...otp]
    next[idx] = d
    setOtp(next)
  }

  const handleDelete = () => {
    let idx = -1
    for (let i = 3; i >= 0; i--) {
      if (otp[i] !== '') { idx = i; break }
    }
    if (idx === -1) return
    const next = [...otp]
    next[idx] = ''
    setOtp(next)
  }

  const handleVerify = () => {
    onSuccess?.()
  }

  const handleResend = () => {
    setOtp(['', '', '', ''])
    setTimer(30)
    setTimerRunning(true)
  }

  // Active box = first empty slot; -1 when all filled
  const activeBoxIdx = isComplete ? -1 : otp.findIndex(v => v === '')

  return (
    <div className="h-full flex flex-col relative" style={AVENIR}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: '#FEF4F4',
          height: 60,
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 16,
          paddingRight: 16,
          gap: 8,
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="focus:outline-none"
          style={{ lineHeight: 0, padding: 4, background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Go back"
        >
          <BackArrowIcon />
        </button>
        <span style={{ fontSize: 16, fontWeight: 500, color: '#2B2522' }}>
          Enter OTP
        </span>
      </div>

      {/* ── Content ──────────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#FFFFFF',
          paddingLeft: 16,
          paddingRight: 16,
          paddingBottom: keypadOpen ? KEYPAD_HEIGHT + 24 : 24,
          transition: 'padding-bottom 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >
        {/* 32px gap from header */}
        <div style={{ height: 32 }} />

        {/* Title */}
        <h1
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: '#2B2522',
            margin: 0,
            marginBottom: 4,
            lineHeight: 1.3,
          }}
        >
          Verify with OTP
        </h1>

        {/* Subcopy — two lines */}
        <div style={{ marginBottom: 32 }}>
          <span style={{ fontSize: 14, fontWeight: 400, color: '#575858', display: 'block' }}>
            We've sent a verification code on
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 400, color: '#575858' }}>
              +91 {phone}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="focus:outline-none"
              style={{ padding: 0, lineHeight: 0, background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}
              aria-label="Edit phone number"
            >
              <EditIcon />
            </button>
          </div>
        </div>

        {/* OTP boxes — centered */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            marginBottom: 32,
          }}
        >
          {otp.map((digit, i) => (
            <OTPBox
              key={i}
              digit={digit}
              isActive={i === activeBoxIdx}
              hasError={false}
            />
          ))}
        </div>

        {/* Error message — centered */}
        {false && (
          <div />
        )}

        {/* Resend / Timer */}
        <div style={{ textAlign: 'center' }}>
          {canResend ? (
            <span style={{ fontSize: 14, color: '#2B2522' }}>
              Didn't receive OTP?{' '}
              <button
                type="button"
                onClick={handleResend}
                className="focus:outline-none"
                style={{
                  fontSize: 14,
                  color: '#E52125',
                  textDecoration: 'underline',
                  textDecorationStyle: 'dotted',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  fontFamily: 'inherit',
                  fontWeight: 400,
                }}
              >
                Resend OTP
              </button>
            </span>
          ) : (
            <span style={{ fontSize: 14 }}>
              <span style={{ color: '#575858' }}>Resend OTP in </span>
              <span style={{ color: '#2B2522', fontWeight: 400 }}>{formatTimer(timer)}</span>
            </span>
          )}
        </div>

        {/* Flexible spacer — pushes Verify + Terms to bottom */}
        <div style={{ flex: 1 }} />

        {/* Verify button */}
        <button
          type="button"
          disabled={!isComplete}
          onClick={handleVerify}
          className="w-full focus:outline-none transition-colors duration-200"
          style={{
            height: 40,
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 500,
            border: 'none',
            backgroundColor: isComplete ? '#2B2522' : '#D5D3D3',
            color: isComplete ? '#FFFFFF' : 'rgba(43,37,34,0.5)',
            cursor: isComplete ? 'pointer' : 'not-allowed',
          }}
        >
          Verify
        </button>

        {/* Terms — 12px below */}
        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <span style={{ fontSize: 14, color: '#2B2522' }}>
            By signing in, you agree to our{' '}
          </span>
          <button
            type="button"
            className="focus:outline-none"
            style={{
              fontSize: 14,
              color: '#E52125',
              textDecoration: 'underline',
              textDecorationStyle: 'dotted',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              fontFamily: 'inherit',
              fontWeight: 400,
            }}
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>

      {/* ── iOS dark keypad overlay ──────────────────────────────── */}
      <IOSKeypad
        visible={keypadOpen}
        onDigit={handleDigit}
        onDelete={handleDelete}
        onDone={() => setKeypadOpen(false)}
      />
    </div>
  )
}
