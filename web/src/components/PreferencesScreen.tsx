import React, { useState, useEffect, useRef } from 'react'

// ─── Constants ────────────────────────────────────────────────────────────────

const AVENIR: React.CSSProperties = {
  fontFamily: "'Avenir Next', 'Avenir', -apple-system, system-ui, sans-serif",
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="#2B2522" strokeWidth="1.5" />
      <path d="M2 9H22" stroke="#2B2522" strokeWidth="1.5" />
      <path d="M7 2V6" stroke="#2B2522" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 2V6" stroke="#2B2522" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="9" height="5" viewBox="0 0 9 5" fill="none" aria-hidden="true">
      <path d="M1 1L4.5 4L8 1" stroke="#2B2522" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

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

function CalendarNavChevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      width="7"
      height="11"
      viewBox="0 0 7 11"
      fill="none"
      aria-hidden="true"
      style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path d="M1 1L6 5.5L1 10" stroke="#2B2522" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="10" cy="10" r="10" fill="#12B768" />
      <path d="M6 10L9 13L14 7" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

function StepTickIcon() {
  return (
    <svg width="7" height="5" viewBox="0 0 7 5" fill="none" aria-hidden="true">
      <path
        d="M1 2.5L2.8 4.2L6 1"
        stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

// ─── Progress Steps ───────────────────────────────────────────────────────────

function ProgressSteps({
  progressPercent,
  stepCompleted,
}: {
  progressPercent: number
  stepCompleted: boolean
}) {
  return (
    <div>
      {/* Row 1: circles + connectors */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>

        {/* Circle 1: tick when completed, empty ring otherwise */}
        {stepCompleted ? (
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            border: '1.5px solid #E52125',
            backgroundColor: '#E52125',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <StepTickIcon />
          </div>
        ) : (
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            border: '1.5px solid #E52125',
            backgroundColor: 'transparent',
            flexShrink: 0, boxSizing: 'border-box',
          }} />
        )}

        {/* Connector 1: red overlay expands from left */}
        <div style={{
          flex: 1, height: 1.5,
          backgroundColor: '#FAD3D3',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 2,
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: `${progressPercent}%`,
            backgroundColor: '#E52125',
            transition: 'width 0.4s ease',
            borderRadius: 2,
          }} />
        </div>

        {/* Circle 2 */}
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          border: '1.5px solid #FAD3D3',
          backgroundColor: 'transparent',
          flexShrink: 0, boxSizing: 'border-box',
        }} />

        {/* Connector 2 */}
        <div style={{ flex: 1, height: 1.5, backgroundColor: '#FAD3D3', borderRadius: 2 }} />

        {/* Circle 3 */}
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          border: '1.5px solid #FAD3D3',
          backgroundColor: 'transparent',
          flexShrink: 0, boxSizing: 'border-box',
        }} />
      </div>

      {/* Row 2: labels — left / center / right */}
      <div style={{ display: 'flex', marginTop: 8, alignItems: 'center', minHeight: 16 }}>
        <span style={{
          flex: 1, fontSize: 12,
          fontWeight: stepCompleted ? 500 : 400,
          color: stepCompleted ? '#2B2522' : '#040403',
          textAlign: 'left',
          lineHeight: '16px',
          ...AVENIR,
        }}>
          About you
        </span>
        <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'center', lineHeight: '16px', ...AVENIR }}>
          Shop for
        </span>
        <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'right', lineHeight: '16px', ...AVENIR }}>
          Brands
        </span>
      </div>
    </div>
  )
}

// ─── Success Toast ────────────────────────────────────────────────────────────

function SuccessToast({ visible }: { visible: boolean }) {
  return (
    <div style={{
      position: 'absolute',
      left: 16, right: 16,
      bottom: 80,
      zIndex: 100,
      backgroundColor: '#D1FADF',
      border: '1px solid #027A48',
      borderRadius: 40,
      padding: '10px 16px',
      display: 'flex', alignItems: 'center', gap: 8,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      pointerEvents: 'none',
    }}>
      <CheckCircleIcon />
      <span style={{ fontSize: 14, fontWeight: 400, color: '#027A48' }}>
        You successfully logged in
      </span>
    </div>
  )
}

// ─── Date Field ───────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function DateField({
  label,
  value,
  onChange,
  onClear,
  isActive,
  onActivate,
  onDeactivate,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  onClear: () => void
  isActive: boolean
  onActivate: () => void
  onDeactivate: () => void
}) {
  const today = new Date()
  const parsed = value ? new Date(value) : null
  const hasValid = parsed && !Number.isNaN(parsed.getTime())

  const [viewYear, setViewYear] = useState(hasValid ? parsed!.getFullYear() : today.getFullYear())
  const [viewMonth, setViewMonth] = useState(hasValid ? parsed!.getMonth() : today.getMonth())
  const minYear = today.getFullYear() - 100
  const maxYear = today.getFullYear() + 20

  useEffect(() => {
    if (!hasValid) return
    setViewYear(parsed!.getFullYear())
    setViewMonth(parsed!.getMonth())
  }, [value])

  const togglePicker = (e: React.MouseEvent) => {
    e.stopPropagation()
    isActive ? onDeactivate() : onActivate()
  }

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const [year, month, day] = dateStr.split('-')
    return `${day} - ${month} - ${year}`
  }

  const isFilled = value !== ''
  const borderColor = isActive ? '#2B2522' : '#D5D3D3'

  // ── Calendar calculations ──────────────────────────────────────
  const daysInMonth    = new Date(viewYear, viewMonth + 1, 0).getDate()
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay()   // 0 = Sun
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate()
  const totalCells     = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7
  const trailingCount  = totalCells - firstDayOfWeek - daysInMonth

  const handleSelectDay = (day: number, e: React.MouseEvent) => {
    e.stopPropagation()
    const mm = String(viewMonth + 1).padStart(2, '0')
    const dd = String(day).padStart(2, '0')
    onChange(`${viewYear}-${mm}-${dd}`)
    onDeactivate()
  }

  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else { setViewMonth(m => m - 1) }
  }
  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else { setViewMonth(m => m + 1) }
  }

  // Selected day (only if viewing same month/year as value)
  const selDate = value ? new Date(value) : null
  const selectedDay = (
    selDate && !Number.isNaN(selDate.getTime()) &&
    selDate.getFullYear() === viewYear &&
    selDate.getMonth() === viewMonth
  ) ? selDate.getDate() : null

  // Today indicator
  const isViewingToday = viewYear === today.getFullYear() && viewMonth === today.getMonth()
  const todayDay = today.getDate()

  // ── Day cell helper ────────────────────────────────────────────
  const DayCell = ({
    day, isSelected, isToday, isMuted, onClick,
  }: {
    day: number; isSelected: boolean; isToday: boolean; isMuted: boolean; onClick?: (e: React.MouseEvent) => void
  }) => (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: 32, height: 32, margin: '0 auto',
        borderRadius: 999, border: 'none',
        backgroundColor: isToday ? '#5C0D0F' : isSelected ? '#FCE9E9' : 'transparent',
        color: isMuted ? '#C8C6C6' : isToday ? '#FFFFFF' : '#2B2522',
        fontSize: 13, fontWeight: isSelected ? 500 : 400,
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'inherit',
      }}
    >
      {day}
    </button>
  )

  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 400, color: '#575858', marginBottom: 4 }}>
        {label}
      </label>

      {/* Input row */}
      <div
        onClick={togglePicker}
        style={{
          height: 40, borderRadius: 8, border: `1px solid ${borderColor}`,
          paddingLeft: 12, paddingRight: 12, fontSize: 14,
          color: isFilled ? '#2B2522' : '#AAA8A7',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          cursor: 'pointer', boxSizing: 'border-box', transition: 'border-color 0.15s ease',
        }}
      >
        <span>{isFilled ? formatDate(value) : 'DD - MM - YYYY'}</span>
        {isActive && isFilled ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onClear()
            }}
            className="focus:outline-none"
            aria-label={`Clear ${label}`}
            style={{ lineHeight: 0, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <ClearIcon />
          </button>
        ) : (
          <CalendarIcon />
        )}
      </div>

      {/* Inline calendar panel */}
      {isActive && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            marginTop: 12, borderRadius: 16,
            border: '1px solid #EDEDEC',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 8px 24px rgba(0,0,0,0.07)',
            padding: '16px 14px 14px',
          }}
        >
          {/* ── Calendar Header ──────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>

            {/* Prev */}
            <button
              type="button" onClick={goToPrev}
              style={{
                width: 28, height: 28, borderRadius: 999, border: 'none',
                backgroundColor: '#F5F4F4', display: 'flex',
                alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}
            >
              <CalendarNavChevron direction="left" />
            </button>

            {/* Month ∨  Year ∨ */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <select
                  aria-label="Select month"
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                  style={{
                    fontSize: 14, fontWeight: 500, color: '#2B2522',
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: 0, paddingRight: 12, fontFamily: 'inherit',
                    appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none',
                  }}
                >
                  {MONTH_NAMES.map((month, idx) => (
                    <option key={month} value={idx}>{month}</option>
                  ))}
                </select>
                <ChevronDown />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <select
                  aria-label="Select year"
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                  style={{
                    fontSize: 14, fontWeight: 400, color: '#575858',
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: 0, paddingRight: 12, fontFamily: 'inherit',
                    appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none',
                  }}
                >
                  {Array.from({ length: maxYear - minYear + 1 }, (_, i) => maxYear - i).map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                <ChevronDown />
              </label>
            </div>

            {/* Next */}
            <button
              type="button" onClick={goToNext}
              style={{
                width: 28, height: 28, borderRadius: 999, border: 'none',
                backgroundColor: '#F5F4F4', display: 'flex',
                alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}
            >
              <CalendarNavChevron direction="right" />
            </button>
          </div>

          {/* ── Weekday Labels ───────────────────────────── */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
            fontSize: 11, fontWeight: 500, color: '#AEACAC',
            textAlign: 'center', marginBottom: 6,
          }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i}>{d}</div>
            ))}
          </div>

          {/* ── Day Grid ─────────────────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 2 }}>

            {/* Prev-month overflow */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => {
              const d = daysInPrevMonth - firstDayOfWeek + 1 + i
              return <DayCell key={`p${d}`} day={d} isSelected={false} isToday={false} isMuted={true} />
            })}

            {/* Current month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              return (
                <DayCell
                  key={day}
                  day={day}
                  isSelected={selectedDay === day}
                  isToday={isViewingToday && todayDay === day}
                  isMuted={false}
                  onClick={e => handleSelectDay(day, e)}
                />
              )
            })}

            {/* Next-month overflow */}
            {Array.from({ length: trailingCount }).map((_, i) => (
              <DayCell key={`n${i}`} day={i + 1} isSelected={false} isToday={false} isMuted={true} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── PreferencesScreen ────────────────────────────────────────────────────────

interface PreferencesScreenProps {
  onBack?: () => void
  onSkip?: () => void
  onContinue?: () => void
  // Lifted state — persists across back/forward navigation
  initialEmail?: string
  initialDob?: string
  initialAnniversary?: string
  onValuesChange?: (email: string, dob: string, anniversary: string) => void
  // Welcome toast — only show once (on first OTP success, not on back-nav)
  showWelcomeToast?: boolean
  onToastDismissed?: () => void
  isStepCompleted?: boolean
}

export default function PreferencesScreen({
  onBack, onSkip, onContinue,
  initialEmail = '', initialDob = '', initialAnniversary = '',
  onValuesChange,
  showWelcomeToast = false, onToastDismissed,
  isStepCompleted = false,
}: PreferencesScreenProps) {
  const [email, setEmail] = useState(initialEmail)
  const [dob, setDob] = useState(initialDob)
  const [anniversary, setAnniversary] = useState(initialAnniversary)
  const [showToast, setShowToast] = useState(false)
  const [emailFocused, setEmailFocused] = useState(false)
  const [dobActive, setDobActive] = useState(false)
  const [annActive, setAnnActive] = useState(false)

  const emailInputRef = useRef<HTMLInputElement>(null)
  const dobFieldRef = useRef<HTMLDivElement>(null)
  const annFieldRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollFieldAboveKeyboard = (el: HTMLElement | null) => {
    const container = scrollContainerRef.current
    if (!el || !container) return

    const containerRect = container.getBoundingClientRect()
    const elRect = el.getBoundingClientRect()

    const keyboardReserve = 260
    const availableHeight = Math.max(containerRect.height - keyboardReserve, 120)
    const targetOffsetWithinContainer = elRect.top - containerRect.top - availableHeight * 0.4

    container.scrollTo({
      top: container.scrollTop + targetOffsetWithinContainer,
      behavior: 'smooth',
    })
  }

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const isFormValid =
    email.trim() !== '' &&
    dob.trim() !== '' &&
    anniversary.trim() !== ''

  // Progress: 0% → 33% → 66% → 93% → 100% (on step completion)
  const filledCount = [isEmailValid, dob !== '', anniversary !== ''].filter(Boolean).length
  const progressPercent = isStepCompleted ? 100
    : filledCount === 0 ? 0
    : filledCount === 1 ? 33
    : filledCount === 2 ? 66
    : 93

  const emailBorderColor = emailFocused ? '#2B2522' : '#D5D3D3'

  const updateEmail = (next: string) => {
    setEmail(next)
    onValuesChange?.(next, dob, anniversary)
  }

  const updateDob = (next: string) => {
    setDob(next)
    onValuesChange?.(email, next, anniversary)
  }

  const updateAnniversary = (next: string) => {
    setAnniversary(next)
    onValuesChange?.(email, dob, next)
  }

  // Show toast only when explicitly triggered (first OTP success), not on back-nav
  useEffect(() => {
    if (!showWelcomeToast) return
    const showTimer = setTimeout(() => setShowToast(true), 150)
    const hideTimer = setTimeout(() => {
      setShowToast(false)
      onToastDismissed?.()
    }, 3150)
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer) }
  }, [showWelcomeToast]) // eslint-disable-line react-hooks/exhaustive-deps

  // Notify parent whenever form values change so they persist across navigation
  useEffect(() => {
    onValuesChange?.(email, dob, anniversary)
  }, [email, dob, anniversary, onValuesChange])

  const handleSaveAndContinue = () => {
    if (!isFormValid) return
    onValuesChange?.(email, dob, anniversary)
    onContinue?.()
  }

  return (
    <div className="h-full flex flex-col relative" style={AVENIR}>
      <style>{`
        .pref-email::placeholder { color: #AAA8A7; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div style={{
        backgroundColor: '#FEF4F4', height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingLeft: 16, paddingRight: 16, flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button" onClick={onBack} className="focus:outline-none"
            style={{
              lineHeight: 0, padding: 4, background: 'none', border: 'none', cursor: 'pointer',
            }}
            aria-label="Go back"
          >
            <BackArrowIcon />
          </button>
          <span style={{ fontSize: 16, fontWeight: 500, color: '#2B2522' }}>
            Enter Preferences
          </span>
        </div>
        <button
          type="button" onClick={onSkip} className="focus:outline-none"
          style={{
            fontSize: 14, fontWeight: 500, color: '#2B2522',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 0', fontFamily: 'inherit',
            textDecorationLine: 'underline', textDecorationStyle: 'dotted',
          }}
        >
          Skip
        </button>
      </div>

      {/* ── Scrollable Content ─────────────────────────────────── */}
      <div
        ref={scrollContainerRef}
        style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          backgroundColor: '#FFFFFF', paddingLeft: 16, paddingRight: 16, overflowY: 'auto',
        }}
      >
        <div style={{ height: 24 }} />

        <ProgressSteps progressPercent={progressPercent} stepCompleted={isStepCompleted} />

        <div style={{ height: 32 }} />

        {/* Promo Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF5F6 0%, #FFF0F2 100%)',
          borderRadius: 16, height: 54, boxSizing: 'border-box', padding: 12,
          display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: '0 0 0 1px rgba(229, 33, 37, 0.1)', flexShrink: 0,
        }}>
          <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1 }}>🎁</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#2B2522', lineHeight: 1.3 }}>
            Complete your profile &amp; enjoy ₹300 off!
          </span>
        </div>

        <div style={{ height: 32 }} />

        {/* Section */}
        <h2 style={{ fontSize: 20, fontWeight: 500, color: '#2B2522', margin: 0, marginBottom: 4, lineHeight: 1.3 }}>
          Unlock special-day deals
        </h2>
        <p style={{ fontSize: 14, fontWeight: 400, color: '#575858', margin: 0, lineHeight: 1.4 }}>
          So you don&apos;t miss offers on important days
        </p>

        <div style={{ height: 24 }} />

        {/* Email * */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 400, color: '#575858', marginBottom: 4 }}>
            Email *
          </label>
          <div style={{ position: 'relative' }}>
            <input
              ref={emailInputRef}
              type="email"
              value={email}
              onChange={(e) => updateEmail(e.target.value)}
              onFocus={() => {
                setEmailFocused(true)
                scrollFieldAboveKeyboard(emailInputRef.current)
              }}
              onBlur={() => setEmailFocused(false)}
              placeholder="Enter your email"
              className="w-full focus:outline-none pref-email"
              style={{
                height: 40, borderRadius: 8,
                border: `1px solid ${emailBorderColor}`,
                paddingLeft: 12, paddingRight: 40, fontSize: 14,
                color: '#2B2522',
                fontFamily: 'inherit', backgroundColor: 'transparent', boxSizing: 'border-box',
                transition: 'border-color 0.15s ease',
              }}
            />
            {emailFocused && email.length > 0 && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => updateEmail('')}
                className="focus:outline-none"
                aria-label="Clear email"
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  lineHeight: 0,
                  cursor: 'pointer',
                }}
              >
                <ClearIcon />
              </button>
            )}
          </div>
        </div>

        {/* Date of Birth * */}
        <div style={{ marginBottom: 20 }} ref={dobFieldRef}>
          <DateField
            label="Date of Birth *"
            value={dob}
            onChange={updateDob}
            onClear={() => updateDob('')}
            isActive={dobActive}
            onActivate={() => {
              setDobActive(true)
              scrollFieldAboveKeyboard(dobFieldRef.current)
            }}
            onDeactivate={() => setDobActive(false)}
          />
        </div>

        {/* Date of Anniversary */}
        <div ref={annFieldRef}>
          <DateField
            label="Date of Anniversary"
            value={anniversary}
            onChange={updateAnniversary}
            onClear={() => updateAnniversary('')}
            isActive={annActive}
            onActivate={() => {
              setAnnActive(true)
              scrollFieldAboveKeyboard(annFieldRef.current)
            }}
            onDeactivate={() => setAnnActive(false)}
          />
        </div>

        <div style={{ flex: 1, minHeight: 24 }} />

        {/* Save and Continue */}
        <button
          type="button"
          disabled={!isFormValid}
          onClick={handleSaveAndContinue}
          className="w-full focus:outline-none"
          style={{
            height: 40, borderRadius: 8, fontSize: 16, fontWeight: 500, border: 'none',
            backgroundColor: isFormValid ? '#2B2522' : '#D5D3D3',
            color: isFormValid ? '#FFFFFF' : 'rgba(43,37,34,0.5)',
            cursor: isFormValid ? 'pointer' : 'not-allowed',
            flexShrink: 0, marginBottom: 24,
          }}
        >
          Save and Continue
        </button>
      </div>

      {/* ── Toast ──────────────────────────────────────────────── */}
      <SuccessToast visible={showToast} />

    </div>
  )
}
