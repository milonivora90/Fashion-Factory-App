import React, { useState, useRef, useEffect } from 'react'

// ─── Country list ──────────────────────────────────────────────────────────────

type Country = {
  flag: string
  name: string
  dialCode: string
  maxDigits: number
}

const COUNTRIES: Country[] = [
  { flag: '🇮🇳', name: 'India',          dialCode: '+91',  maxDigits: 10 },
  { flag: '🇺🇸', name: 'United States',  dialCode: '+1',   maxDigits: 10 },
  { flag: '🇬🇧', name: 'United Kingdom', dialCode: '+44',  maxDigits: 10 },
  { flag: '🇦🇪', name: 'UAE',            dialCode: '+971', maxDigits: 9  },
  { flag: '🇸🇬', name: 'Singapore',      dialCode: '+65',  maxDigits: 8  },
  { flag: '🇦🇺', name: 'Australia',      dialCode: '+61',  maxDigits: 9  },
  { flag: '🇨🇦', name: 'Canada',         dialCode: '+1',   maxDigits: 10 },
  { flag: '🇩🇪', name: 'Germany',        dialCode: '+49',  maxDigits: 11 },
]

// ─── Icons ─────────────────────────────────────────────────────────────────────

function ChevronDown() {
  return (
    <svg width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true">
      <path
        d="M1 1L6 6L11 1"
        stroke="#9CA3AF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ClearIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="#D5D3D3" />
      <path
        d="M5.5 5.5L10.5 10.5M10.5 5.5L5.5 10.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─── PhoneInput ────────────────────────────────────────────────────────────────

interface PhoneInputProps {
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
}

export default function PhoneInput({ value, onChange, onFocus, onBlur }: PhoneInputProps) {
  const [country, setCountry] = useState<Country>(COUNTRIES[0])
  const [open, setOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const hasValue = value.length > 0

  // Close dropdown on outside click
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, country.maxDigits)
    onChange(digits)
  }

  const selectCountry = (c: Country) => {
    setCountry(c)
    setOpen(false)
    onChange('')
  }

  return (
    <div className="relative" ref={wrapperRef}>

      {/* ── Input row ───────────────────────────────────────── */}
      <div
        className="flex items-center h-10 px-3.5 bg-white transition-colors"
        style={{
          borderRadius: 8,
          border: `1px solid ${isFocused ? '#2B2522' : '#D5D3D3'}`,
        }}
      >
        {/* Country selector */}
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-1.5 pr-2.5 shrink-0 focus:outline-none"
          aria-label="Select country code"
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          <span className="text-[20px] leading-none" role="img" aria-label={`${country.name} flag`}>
            {country.flag}
          </span>
          <ChevronDown />
        </button>

        {/* Vertical separator */}
        <div
          className="w-px h-5 mr-2.5 shrink-0"
          style={{ backgroundColor: '#D5D3D3' }}
        />

        {/* Dial code */}
        <span
          className="pr-2 shrink-0 select-none"
          style={{ fontSize: 14, fontWeight: 400, color: hasValue ? '#2B2522' : '#AAA8A7' }}
        >
          {country.dialCode}
        </span>

        {/* Number field */}
        <input
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={handleChange}
          placeholder="9192687320"
          maxLength={country.maxDigits}
          className="flex-1 bg-transparent outline-none min-w-0"
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: '#2B2522',
          }}
          aria-label="Mobile number"
          onFocus={() => {
            setIsFocused(true)
            onFocus?.()
          }}
          onBlur={() => {
            setIsFocused(false)
            onBlur?.()
          }}
        />

        {/* Clear button — only visible when typing */}
        {hasValue && isFocused && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="shrink-0 ml-1.5 focus:outline-none"
            aria-label="Clear number"
          >
            <ClearIcon />
          </button>
        )}
      </div>

      {/* ── Country dropdown ─────────────────────────────────── */}
      {open && (
        <div
          className="absolute left-0 right-0 bg-white z-50"
          style={{
            top: 44,
            borderRadius: 8,
            boxShadow: '0 4px 20px rgba(0,0,0,0.14)',
            maxHeight: 220,
            overflowY: 'auto',
          }}
          role="listbox"
          aria-label="Select country"
        >
          {COUNTRIES.map((c) => (
            <button
              key={`${c.name}-${c.dialCode}`}
              type="button"
              role="option"
              aria-selected={c.name === country.name}
              onClick={() => selectCountry(c)}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 text-left
                transition-colors duration-100
                ${c.name === country.name ? 'bg-rose-50' : 'hover:bg-gray-50'}
              `}
            >
              <span className="text-[20px] leading-none shrink-0">{c.flag}</span>
              <span className="flex-1" style={{ fontSize: 14, color: '#2B2522' }}>{c.name}</span>
              <span style={{ fontSize: 13, color: '#575858' }} className="shrink-0">{c.dialCode}</span>
            </button>
          ))}
        </div>
      )}

      <style>{`
        input[aria-label="Mobile number"]::placeholder { color: #AAA8A7; }
      `}</style>
    </div>
  )
}
