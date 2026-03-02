import React, { useState } from 'react'
import BrandCarousel from './BrandCarousel'
import PhoneInput from './PhoneInput'
import SocialButton from './SocialButton'

// ─── Decorative fence stripes ─────────────────────────────────────────────────

const STRIPE_COLORS = [
  'rgba(252,233,233,0.5)',
  'rgba(250,211,211,0.5)',
]

function BackgroundStripes() {
  return (
    <div
      className="absolute top-0 left-0 right-0 pointer-events-none"
      aria-hidden="true"
      style={{ height: 80 }}
    >
      <div className="flex h-full">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 24,
              height: 80,
              flexShrink: 0,
              backgroundColor: STRIPE_COLORS[i % 2],
              borderBottomLeftRadius: 12,
              borderBottomRightRadius: 12,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 55%)',
        }}
      />
    </div>
  )
}

// ─── iOS Dark Numeric Keypad ──────────────────────────────────────────────────
// Total height: toolbar(44) + 4 rows×54px + 3 gaps×1px + 4px bottom = 265px

const KEYPAD_HEIGHT = 265

const KEY_ROWS = [
  [{ k: '1', s: ''     }, { k: '2', s: 'ABC'  }, { k: '3', s: 'DEF'  }],
  [{ k: '4', s: 'GHI'  }, { k: '5', s: 'JKL'  }, { k: '6', s: 'MNO'  }],
  [{ k: '7', s: 'PQRS' }, { k: '8', s: 'TUV'  }, { k: '9', s: 'WXYZ' }],
  [{ k: '',  s: ''     }, { k: '0', s: '+'    }, { k: '⌫', s: ''     }],
]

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
                  // digit keys are slightly lighter, special/blank keys are darkest
                  backgroundColor: k && k !== '⌫' ? '#333336' : k === '⌫' ? '#1C1C1E' : '#1C1C1E',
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

// ─── LoginScreen ──────────────────────────────────────────────────────────────

const AVENIR: React.CSSProperties = {
  fontFamily: "'Avenir Next', 'Avenir', -apple-system, system-ui, sans-serif",
}

export default function LoginScreen({ onContinue }: { onContinue?: (phone: string) => void }) {
  const [phone, setPhone] = useState('')
  const [keypadOpen, setKeypadOpen] = useState(false)
  const isEnabled = phone.length === 10

  const handleDigit = (d: string) => {
    setPhone(p => p.length < 10 ? p + d : p)
  }

  const handleDelete = () => {
    setPhone(p => p.slice(0, -1))
  }

  return (
    <div className="h-full flex flex-col relative" style={AVENIR}>

      {/* ── Content wrapper ───────────────────────────────────────
       *  Shifts up by KEYPAD_HEIGHT when keypad opens so the phone
       *  input stays visible above the keypad at all times.
       */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#FFF0F2',
          transform: keypadOpen ? `translateY(-${KEYPAD_HEIGHT}px)` : 'translateY(0)',
          transition: 'transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
      >

        {/* ── Hero section ───────────────────────────────────────
         *  paddingTop: 120 = fence(80) + gap(40)
         */}
        <div className="relative overflow-hidden" style={{ paddingTop: 120 }}>
          <BackgroundStripes />

          {/* Skip button */}
          <button
            type="button"
            className="absolute z-10 right-4 text-[14px] underline decoration-dotted py-1.5 px-2 focus:outline-none"
            style={{ top: 22, fontWeight: 500, color: '#2B2522' }}
            aria-label="Skip onboarding"
          >
            Skip
          </button>

          <BrandCarousel />

          {/* 16px gap before white login card */}
          <div style={{ height: 16 }} aria-hidden="true" />
        </div>

        {/* ── Login card ──────────────────────────────────────── */}
        <div
          className="flex-1 bg-white px-4 pb-8"
          style={{
            paddingTop: 40,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            boxShadow: '0 -4px 20px rgba(0,0,0,0.06)',
          }}
        >
          {/* Title — 40px from pink card top, 20px below to input */}
          <h2
            className="leading-tight"
            style={{ fontSize: 20, fontWeight: 500, color: '#2B2522', marginBottom: 20 }}
          >
            Login or Sign Up
          </h2>

          <PhoneInput
            value={phone}
            onChange={setPhone}
            onFocus={() => setKeypadOpen(true)}
            onBlur={() => setKeypadOpen(false)}
          />

          {/* Continue — 20px below input */}
          <button
            type="button"
            disabled={!isEnabled}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => isEnabled && onContinue?.(phone)}
            className="w-full transition-colors duration-200 focus:outline-none"
            style={{
              marginTop: 20,
              height: 40,
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 500,
              backgroundColor: isEnabled ? '#2B2522' : '#D5D3D3',
              color: isEnabled ? '#FFFFFF' : 'rgba(43,37,34,0.5)',
              cursor: isEnabled ? 'pointer' : 'not-allowed',
            }}
          >
            Continue
          </button>

          {/* OR divider — 24px above and below */}
          <div className="flex items-center" style={{ marginTop: 24, marginBottom: 24 }}>
            <div className="flex-1 h-px" style={{ backgroundColor: '#D5D3D3' }} />
            <span
              className="mx-3.5 select-none"
              style={{ fontSize: 12, fontWeight: 400, color: '#2B2522' }}
            >
              Or
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: '#D5D3D3' }} />
          </div>

          <SocialButton
            icon="google"
            label="Continue with Google"
            onClick={() => {}}
          />
        </div>
      </div>

      {/* ── iOS dark keypad overlay ─────────────────────────────
       *  Absolute bottom-0 — not inside the translating wrapper,
       *  so it stays fixed at the bottom of the frame.
       */}
      <IOSKeypad
        visible={keypadOpen}
        onDigit={handleDigit}
        onDelete={handleDelete}
        onDone={() => setKeypadOpen(false)}
      />
    </div>
  )
}
