import React, { useState, useRef, useEffect } from 'react'
import greenStrip from '../assets/green-strip.svg'
import confettiBurst from '../assets/confetti-burst.gif'

const AVENIR: React.CSSProperties = {
  fontFamily: "'Avenir Next', 'Avenir', -apple-system, system-ui, sans-serif",
}
const HELVETICA: React.CSSProperties = {
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function StepTickIcon() {
  return (
    <svg width="7" height="5" viewBox="0 0 7 5" fill="none">
      <path d="M1 2.5L2.8 4.2L6 1" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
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

// Green checkmark badge — sits outside the circle
function GreenCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="9" fill="#22C55E" />
      <path d="M5 9.5L7.5 12L13 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseXIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 7L17 17M17 7L7 17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// ─── Progress Steps — Step 3 active (dynamic connector) ──────────────────────
function ProgressStepsStep3({
  brandCount,
  aboutYouCompleted,
  shopForCompleted,
  onGoToAboutYou,
  onGoToShopFor,
}: {
  brandCount: number
  aboutYouCompleted: boolean
  shopForCompleted: boolean
  onGoToAboutYou?: () => void
  onGoToShopFor?: () => void
}) {
  // Connector between step2–3: fills proportionally — 0 brands=0%, 1=50%, 2+=100%
  const connector2Percent = brandCount === 0 ? 0 : brandCount === 1 ? 50 : 100

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* Step 1 — done */}
        {aboutYouCompleted ? (
          <button
            type="button"
            onClick={onGoToAboutYou}
            className="focus:outline-none"
            aria-label="Go to About you step"
            style={{ background: 'none', border: 'none', padding: 0, lineHeight: 0, cursor: 'pointer' }}
          >
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              border: '1.5px solid #E52125', backgroundColor: '#E52125',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <StepTickIcon />
            </div>
          </button>
        ) : (
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            border: '1.5px solid #E52125', backgroundColor: 'transparent',
            flexShrink: 0, boxSizing: 'border-box',
          }} />
        )}

        {/* Connector 1 — fully filled */}
        <div style={{
          flex: 1, height: 1.5, backgroundColor: '#FAD3D3',
          position: 'relative', overflow: 'hidden', borderRadius: 2,
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: '100%', backgroundColor: '#E52125', borderRadius: 2,
          }} />
        </div>

        {/* Step 2 — done */}
        {shopForCompleted ? (
          <button
            type="button"
            onClick={onGoToShopFor}
            className="focus:outline-none"
            aria-label="Go to Shop for step"
            style={{ background: 'none', border: 'none', padding: 0, lineHeight: 0, cursor: 'pointer' }}
          >
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              border: '1.5px solid #E52125', backgroundColor: '#E52125',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <StepTickIcon />
            </div>
          </button>
        ) : (
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            border: '1.5px solid #E52125', backgroundColor: '#FFFFFF',
            flexShrink: 0, boxSizing: 'border-box',
          }} />
        )}

        {/* Connector 2 — fills based on brand selection */}
        <div style={{
          flex: 1, height: 1.5, backgroundColor: '#FAD3D3',
          position: 'relative', overflow: 'hidden', borderRadius: 2,
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: `${connector2Percent}%`,
            backgroundColor: '#E52125',
            transition: 'width 0.4s ease',
            borderRadius: 2,
          }} />
        </div>

        {/* Step 3 — current (fills solid when 2+ brands) */}
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          border: '1.5px solid #E52125',
          backgroundColor: brandCount >= 2 ? '#E52125' : '#FFFFFF',
          flexShrink: 0, boxSizing: 'border-box',
          display: brandCount >= 2 ? 'flex' : 'block',
          alignItems: 'center', justifyContent: 'center',
          transition: 'background-color 0.3s ease',
        }}>
          {brandCount >= 2 && <StepTickIcon />}
        </div>
      </div>

      <div style={{ display: 'flex', marginTop: 8, alignItems: 'center', minHeight: 16 }}>
        {aboutYouCompleted ? (
          <button
            type="button"
            onClick={onGoToAboutYou}
            className="focus:outline-none"
            style={{ flex: 1, fontSize: 12, fontWeight: 500, color: '#2B2522', textAlign: 'left', lineHeight: '16px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', ...AVENIR }}
          >
            About you
          </button>
        ) : (
          <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'left', lineHeight: '16px', ...AVENIR }}>About you</span>
        )}
        {shopForCompleted ? (
          <button
            type="button"
            onClick={onGoToShopFor}
            className="focus:outline-none"
            style={{ flex: 1, fontSize: 12, fontWeight: 500, color: '#2B2522', textAlign: 'center', lineHeight: '16px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', ...AVENIR }}
          >
            Shop for
          </button>
        ) : (
          <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'center', lineHeight: '16px', ...AVENIR }}>Shop for</span>
        )}
        <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'right', lineHeight: '16px', ...AVENIR }}>Brands</span>
      </div>
    </div>
  )
}

// ─── Brand Data ───────────────────────────────────────────────────────────────
interface Brand { id: string; name: string; logo?: string }

const BRANDS: Brand[] = [
  // A
  { id: 'aarke',            name: 'Aarke\nRitu Kumar' },
  { id: 'acai',             name: 'Acai' },
  { id: 'accessorize',      name: 'Accessorize\nLondon',  logo: 'https://logo.clearbit.com/accessorize.com' },
  { id: 'adidas',           name: 'Adidas',               logo: 'https://logo.clearbit.com/adidas.com' },
  { id: 'adidas-originals', name: 'Adidas\nOriginals',    logo: 'https://logo.clearbit.com/adidas.com' },
  { id: 'adorenite',        name: 'Adorenite' },
  { id: 'aero-jeans',       name: 'Aero Jeans' },
  { id: 'affetto',          name: 'Affetto' },
  // B
  { id: 'bata',             name: 'Bata',                 logo: 'https://logo.clearbit.com/bata.com' },
  { id: 'biba',             name: 'Biba' },
  { id: 'blackberrys',      name: 'Blackberrys' },
  { id: 'buffalo',          name: 'Buffalo\nLondon' },
  // C
  { id: 'ck',               name: 'Calvin Klein',          logo: 'https://logo.clearbit.com/calvinklein.com' },
  { id: 'celio',            name: 'Celio*' },
  { id: 'chemistry',        name: 'Chemistry' },
  { id: 'cottonworld',      name: 'Cotton\nWorld' },
  // D
  { id: 'dune',             name: 'Dune\nLondon' },
  { id: 'dressberry',       name: 'Dressberry' },
  // E
  { id: 'ed-hardy',         name: 'Ed Hardy',              logo: 'https://logo.clearbit.com/edhardy.com' },
  { id: 'elle',             name: 'Elle' },
  // F
  { id: 'fabindia',         name: 'Fabindia',              logo: 'https://logo.clearbit.com/fabindia.com' },
  { id: 'forever21',        name: 'Forever 21',            logo: 'https://logo.clearbit.com/forever21.com' },
  { id: 'flying-machine',   name: 'Flying\nMachine' },
  { id: 'forca',            name: 'Forca' },
  // G
  { id: 'gap',              name: 'GAP',                   logo: 'https://logo.clearbit.com/gap.com' },
  { id: 'global-desi',      name: 'Global Desi' },
  { id: 'guess',            name: 'Guess',                 logo: 'https://logo.clearbit.com/guess.com' },
  // H
  { id: 'hm',               name: 'H&M',                   logo: 'https://logo.clearbit.com/hm.com' },
  // I
  { id: 'indian-terrain',   name: 'Indian\nTerrain' },
  // J
  { id: 'jack-jones',       name: 'Jack &\nJones',         logo: 'https://logo.clearbit.com/jackjones.com' },
  { id: 'jockey',           name: 'Jockey',                logo: 'https://logo.clearbit.com/jockey.com' },
  // K
  { id: 'kalki',            name: 'Kalki\nFashion' },
  // L
  { id: 'levis',            name: "Levi's",                logo: 'https://logo.clearbit.com/levi.com' },
  { id: 'louis-philippe',   name: 'Louis\nPhilippe' },
  // M
  { id: 'marks-spencer',    name: "Marks &\nSpencer",      logo: 'https://logo.clearbit.com/marksandspencer.com' },
  { id: 'manyavar',         name: 'Manyavar',              logo: 'https://logo.clearbit.com/manyavar.com' },
  { id: 'mango',            name: 'Mango',                 logo: 'https://logo.clearbit.com/mango.com' },
  // N
  { id: 'nike',             name: 'Nike',                  logo: 'https://logo.clearbit.com/nike.com' },
  { id: 'nine-west',        name: 'Nine West',             logo: 'https://logo.clearbit.com/ninewest.com' },
  // O
  { id: 'only',             name: 'Only',                  logo: 'https://logo.clearbit.com/only.com' },
  // P
  { id: 'pantaloons',       name: 'Pantaloons' },
  { id: 'pepe-jeans',       name: 'Pepe Jeans',            logo: 'https://logo.clearbit.com/pepejeans.com' },
  { id: 'peter-england',    name: 'Peter\nEngland' },
  // R
  { id: 'ritu-kumar',       name: 'Ritu Kumar' },
  // S
  { id: 'sabyasachi',       name: 'Sabyasachi' },
  { id: 'spykar',           name: 'Spykar' },
  { id: 'superdry',         name: 'Superdry',              logo: 'https://logo.clearbit.com/superdry.com' },
  // T
  { id: 'tommy',            name: 'Tommy\nHilfiger',       logo: 'https://logo.clearbit.com/tommy.com' },
  // U
  { id: 'ucb',              name: 'United\nBenetton',      logo: 'https://logo.clearbit.com/benetton.com' },
  { id: 'us-polo',          name: 'US Polo\nAssn',         logo: 'https://logo.clearbit.com/uspoloassn.com' },
  // V
  { id: 'van-heusen',       name: 'Van Heusen' },
  { id: 'vero-moda',        name: 'Vero Moda',             logo: 'https://logo.clearbit.com/veromoda.com' },
  // W
  { id: 'w-for-woman',      name: 'W' },
  { id: 'westside',         name: 'Westside' },
  { id: 'woodland',         name: 'Woodland',              logo: 'https://logo.clearbit.com/woodland.co.in' },
  // Z
  { id: 'zara',             name: 'Zara',                  logo: 'https://logo.clearbit.com/zara.com' },
  { id: 'zodiac',           name: 'Zodiac' },
]

function getInitials(name: string): string {
  return name.replace(/\n/g, ' ').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function groupByLetter(brands: Brand[]): Map<string, Brand[]> {
  const map = new Map<string, Brand[]>()
  for (const b of brands) {
    const letter = b.name[0].toUpperCase()
    if (!map.has(letter)) map.set(letter, [])
    map.get(letter)!.push(b)
  }
  return map
}

const GROUPED = groupByLetter(BRANDS)
const AVAILABLE_LETTERS = Array.from(GROUPED.keys()).sort()

const LOCATION_VALUE_PROPS = [
  { subtitle: 'Turn on location to', title: 'Find nearby store deals' },
  { subtitle: 'Turn on location to', title: 'Scan & skip queues' },
  { subtitle: 'Turn on location to', title: 'Checkout faster with in-app billing' },
]

function ValuePropIllustration() {
  const circles = [
    { src: 'https://logo.clearbit.com/americantourister.com', x: 2, y: 6, bg: '#C4122F', dark: true, bordered: false },
    { src: 'https://logo.clearbit.com/ikea.com', x: 55, y: 3, bg: '#E8F3EF', dark: false, bordered: true },
    { src: 'https://logo.clearbit.com/zara.com', x: 107, y: 6, bg: '#111111', dark: true, bordered: false },
    { src: 'https://logo.clearbit.com/sephora.com', x: 2, y: 54, bg: '#FBE7E2', dark: false, bordered: true },
    { src: 'https://logo.clearbit.com/target.com', x: 55, y: 54, bg: '#EF2A2D', dark: true, bordered: false },
    { src: 'https://logo.clearbit.com/myntra.com', x: 107, y: 54, bg: '#FDE9DA', dark: false, bordered: true },
    { src: 'https://logo.clearbit.com/adidas.com', x: 2, y: 102, bg: '#111111', dark: true, bordered: false },
    { src: 'https://logo.clearbit.com/nike.com', x: 55, y: 102, bg: '#E9F0FF', dark: false, bordered: true },
    { src: 'https://logo.clearbit.com/levis.com', x: 107, y: 102, bg: '#C8102E', dark: true, bordered: false },
  ]

  return (
    <div style={{ width: 157, height: 157, position: 'relative', margin: '0 auto' }}>
      {circles.map((c, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: c.x,
            top: c.y,
            width: 46,
            height: 46,
            borderRadius: '50%',
            backgroundColor: c.bg,
            border: c.bordered ? '2px solid #E7D3D3' : 'none',
            boxShadow: c.bordered ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={c.src}
            alt=""
            style={{ width: 28, height: 28, objectFit: 'contain', filter: c.dark ? 'invert(1)' : 'none' }}
          />
        </div>
      ))}
    </div>
  )
}

// ─── Brand Card ───────────────────────────────────────────────────────────────
function BrandCard({ brand, selected, onToggle }: { brand: Brand; selected: boolean; onToggle: () => void }) {
  const [logoError, setLogoError] = useState(false)
  const showLogo = !!brand.logo && !logoError

  return (
    <button
      type="button"
      onClick={onToggle}
      className="focus:outline-none"
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 6, background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        width: '100%',
      }}
    >
      {/* Circle wrapper — overflow visible so checkmark sits outside */}
      <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
        {/* Circle */}
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          background: 'linear-gradient(180deg, #FFFFFF 8.333%, #FCE9E9 100%)',
          border: '1px solid rgba(229,33,37,0.12)',
          boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
          boxShadow: '0px 4px 12px 0px rgba(92,13,15,0.05)',
        }}>
          {showLogo ? (
            <img
              src={brand.logo}
              alt={brand.name}
              onError={() => setLogoError(true)}
              style={{ width: 36, height: 36, objectFit: 'contain', display: 'block' }}
            />
          ) : (
            <span style={{ fontSize: 12, fontWeight: 700, color: '#E52125', ...AVENIR }}>
              {getInitials(brand.name)}
            </span>
          )}
        </div>

        {/* Checkmark — OUTSIDE the circle, top-right corner, always above grid */}
        {selected && (
          <div style={{
            position: 'absolute', top: -4, right: -4,
            width: 18, height: 18, borderRadius: '50%',
            zIndex: 2,
          }}>
            <GreenCheck />
          </div>
        )}
      </div>

      {/* Brand name */}
      <span style={{
        fontSize: 12, fontWeight: 400,
        color: selected ? '#2B2522' : '#575858',
        textAlign: 'center', lineHeight: 1.4,
        whiteSpace: 'pre-line', ...HELVETICA,
      }}>
        {brand.name}
      </span>
    </button>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────
interface PreferencesBrandsScreenProps {
  onBack?: () => void
  onContinue?: () => void
  onGoToAboutYou?: () => void
  onGoToShopFor?: () => void
  // Persisted state
  initialSelectedBrandIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  aboutYouCompleted?: boolean
  shopForCompleted?: boolean
}

export default function PreferencesBrandsScreen({
  onBack, onContinue, onGoToAboutYou, onGoToShopFor,
  initialSelectedBrandIds = [], onSelectionChange,
  aboutYouCompleted = true,
  shopForCompleted = true,
}: PreferencesBrandsScreenProps) {
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(
    () => new Set(initialSelectedBrandIds)
  )
  const [activeLetter, setActiveLetter] = useState(AVAILABLE_LETTERS[0] ?? 'A')
  const [showLocationSheet, setShowLocationSheet] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [hasShownConfetti, setHasShownConfetti] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const letterGroupRefs = useRef<Record<string, HTMLDivElement | null>>({})
  useEffect(() => {
    if (!showLocationSheet) return
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % LOCATION_VALUE_PROPS.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [showLocationSheet])

  const isFormValid = selectedBrands.size > 0

  function toggleBrand(id: string) {
    setSelectedBrands(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      onSelectionChange?.(Array.from(next))
      return next
    })
  }

  function handleLetterClick(letter: string) {
    setActiveLetter(letter)
    const groupEl = letterGroupRefs.current[letter]
    const container = scrollRef.current
    if (groupEl && container) {
      const containerTop = container.getBoundingClientRect().top
      const groupTop = groupEl.getBoundingClientRect().top
      container.scrollTo({ top: container.scrollTop + (groupTop - containerTop), behavior: 'smooth' })
    }
  }

  function openLocationSheet() {
    onContinue?.()
    setShowLocationSheet(true)
    setActiveSlide(0)
    if (!hasShownConfetti) {
      setHasShownConfetti(true)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  function handleEnableLocation() {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setShowLocationSheet(false),
        () => setShowLocationSheet(false),
        { enableHighAccuracy: false, timeout: 6000 }
      )
      return
    }
    setShowLocationSheet(false)
  }

  return (
    <div className="h-full flex flex-col relative" style={AVENIR}>
      <style>{`
        .ff-hide-scroll::-webkit-scrollbar { display: none; }
        .ff-hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes ff-confetti-fall-screen {
          0% { transform: translate(-50%, -58%) scale(1.02); opacity: 0; }
          10% { opacity: 1; }
          70% { transform: translate(-50%, -36%) scale(1.08); opacity: 1; }
          100% { transform: translate(-50%, -22%) scale(1.1); opacity: 0; }
        }
        @keyframes ff-sheet-up {
          0% { transform: translateY(100%); opacity: 0.9; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      {/* ── Header ── */}
      <div style={{
        backgroundColor: '#FEF4F4', height: 60, flexShrink: 0,
        display: 'flex', alignItems: 'center',
        paddingLeft: 16, paddingRight: 16,
        position: 'relative',
        gap: 8,
      }}>
        <button
          type="button" onClick={onBack} className="focus:outline-none"
          style={{ lineHeight: 0, padding: 4, background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Go back"
        >
          <BackArrowIcon />
        </button>
        <span style={{ fontSize: 16, fontWeight: 500, color: '#2B2522' }}>Enter Preferences</span>
        <button
          type="button" onClick={onBack} className="focus:outline-none"
          style={{
            position: 'absolute', right: 16,
            fontSize: 14, fontWeight: 500, color: '#2B2522',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 0', fontFamily: 'inherit',
            textDecorationLine: 'underline', textDecorationStyle: 'dotted',
          }}
        >
          Skip
        </button>
      </div>

      {/* ── Body ── */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0,
        backgroundColor: '#FFFFFF', paddingLeft: 16, paddingRight: 16,
      }}>
        <div style={{ height: 24, flexShrink: 0 }} />

        <div style={{ flexShrink: 0 }}>
          <ProgressStepsStep3
            brandCount={selectedBrands.size}
            aboutYouCompleted={aboutYouCompleted}
            shopForCompleted={shopForCompleted}
            onGoToAboutYou={onGoToAboutYou}
            onGoToShopFor={onGoToShopFor}
          />
        </div>

        <div style={{ height: 32, flexShrink: 0 }} />

        {/* Promo banner */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF5F6 0%, #FFF0F2 100%)',
          borderRadius: 16, height: 54, boxSizing: 'border-box', padding: 12,
          display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: '0 0 0 1px rgba(229,33,37,0.1)', flexShrink: 0,
        }}>
          <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1 }}>🎁</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#2B2522', lineHeight: 1.3 }}>
            Complete your profile &amp; enjoy ₹300 off!
          </span>
        </div>

        <div style={{ height: 32, flexShrink: 0 }} />

        {/* Title + subtitle */}
        <h2 style={{ fontSize: 20, fontWeight: 500, color: '#2B2522', margin: 0, marginBottom: 4, lineHeight: 1.3, flexShrink: 0 }}>
          Select brands you love
        </h2>
        <p style={{ fontSize: 14, fontWeight: 400, color: '#575858', margin: 0, lineHeight: 1.4, flexShrink: 0, ...HELVETICA }}>
          For better picks &amp; offers
        </p>

        <div style={{ height: 32, flexShrink: 0 }} />

        {/* ── Letter Tabs — horizontal scroll ── */}
        <div
          className="ff-hide-scroll"
          style={{
            display: 'flex', gap: 8, overflowX: 'auto', flexShrink: 0,
            // 32px gap between tabs and first logo row
            marginBottom: 32,
          }}
        >
          {AVAILABLE_LETTERS.map(letter => {
            const active = activeLetter === letter
            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleLetterClick(letter)}
                className="focus:outline-none"
                style={{
                  flexShrink: 0,
                  height: 29, minWidth: 29, padding: '6px 10px',
                  borderRadius: 8,
                  border: `1px solid ${active ? '#E52125' : '#E2E0E0'}`,
                  backgroundColor: '#FFFFFF',
                  color: active ? '#E52125' : '#2B2522',
                  fontSize: 12, fontWeight: active ? 500 : 400,
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  ...HELVETICA,
                }}
              >
                {letter}
              </button>
            )
          })}
        </div>

        {/* ── Brand grid wrapper with bottom gradient ── */}
        <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
          {/* Scrollable grid — paddingTop gives room so top-row checkmarks (top:-4) aren't clipped */}
          <div
            ref={scrollRef}
            className="ff-hide-scroll"
            style={{
              height: '100%', overflowY: 'auto',
              paddingTop: 6, paddingBottom: 4,
              boxSizing: 'border-box',
            }}
          >
            {AVAILABLE_LETTERS.map((letter, idx) => {
              const brands = GROUPED.get(letter) ?? []
              return (
                <div key={letter} ref={el => { letterGroupRefs.current[letter] = el }}>
                  {/* Letter divider between groups (not before the first group) */}
                  {idx > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <div style={{ flex: 1, height: 1, backgroundColor: '#E2E0E0' }} />
                      <span style={{ fontSize: 12, color: '#AAA8A7', ...HELVETICA }}>{letter}</span>
                      <div style={{ flex: 1, height: 1, backgroundColor: '#E2E0E0' }} />
                    </div>
                  )}

                  {/* 4-column CSS grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    columnGap: 16,
                    rowGap: 24,
                    marginBottom: 16,
                  }}>
                    {brands.map(brand => (
                      <BrandCard
                        key={brand.id}
                        brand={brand}
                        selected={selectedBrands.has(brand.id)}
                        onToggle={() => toggleBrand(brand.id)}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* White gradient fade — bottom of scroll area */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: 72,
            background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)',
            pointerEvents: 'none',
          }} />
        </div>

        {/* 24px gap between scroll area and CTA */}
        <div style={{ height: 24, flexShrink: 0 }} />

        {/* ── CTA ── */}
        <button
          type="button"
          disabled={!isFormValid}
          onClick={openLocationSheet}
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

      {showLocationSheet && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.60)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 120,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          {showConfetti && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 180,
              }}
            >
              <img
                src={confettiBurst}
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 420,
                  height: 420,
                  objectFit: 'contain',
                  animation: 'ff-confetti-fall-screen 3s ease-out forwards',
                }}
              />
            </div>
          )}
          <div style={{ animation: 'ff-sheet-up 0.32s cubic-bezier(0.22, 0.61, 0.36, 1) both' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <button
                type="button"
                onClick={() => setShowLocationSheet(false)}
                className="focus:outline-none"
                aria-label="Close"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#2B2522',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <CloseXIcon />
              </button>
            </div>

            <div style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 41, overflow: 'hidden', backgroundColor: 'rgba(0,0,0,0.60)' }}>
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#027A48',
                  WebkitMaskImage: `url(${greenStrip})`,
                  maskImage: `url(${greenStrip})`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center top',
                  maskPosition: 'center top',
                  transform: 'scaleX(1.06)',
                  transformOrigin: 'center top',
                }}
              />
              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  height: '100%',
                  width: '100%',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: '20px',
                }}
              >
                🎉 ₹300 off unlocked! Will be applied at checkout
              </span>
            </div>

            <div style={{ paddingLeft: 16, paddingRight: 16, paddingTop: 32, paddingBottom: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 400, color: '#575858', lineHeight: '20px' }}>
                {LOCATION_VALUE_PROPS[activeSlide].subtitle}
              </div>
              <div style={{ marginTop: 4, fontSize: 20, fontWeight: 500, color: '#2B2522', lineHeight: '28px' }}>
                {LOCATION_VALUE_PROPS[activeSlide].title}
              </div>

              <div style={{ marginTop: 24 }}>
                <ValuePropIllustration />
              </div>

              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
                {LOCATION_VALUE_PROPS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="focus:outline-none"
                    aria-label={`Slide ${idx + 1}`}
                    style={{
                      width: idx === activeSlide ? 20 : 7,
                      height: 7,
                      borderRadius: 999,
                      border: 'none',
                      backgroundColor: idx === activeSlide ? '#E52125' : '#F5A6A8',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleEnableLocation}
                className="w-full focus:outline-none"
                style={{
                  marginTop: 40,
                  height: 40,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#2B2522',
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Enable location
              </button>

              <button
                type="button"
                onClick={() => setShowLocationSheet(false)}
                className="w-full focus:outline-none"
                style={{
                  marginTop: 8,
                  border: 'none',
                  background: 'none',
                  color: '#2B2522',
                  fontSize: 16,
                  fontWeight: 500,
                  padding: '4px 0',
                  cursor: 'pointer',
                }}
              >
                Choose store manually
              </button>
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  )
}
