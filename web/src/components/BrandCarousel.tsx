import React, { useState, useEffect, useRef } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Brand = {
  bg: string
  type: 'emoji' | 'text'
  value: string
  textColor?: string
  fontSize?: number
  fontWeight?: string
  letterSpacing?: string
  large?: boolean
}

type Slide = {
  title: string
  subtitle: string
  brands: Brand[]
}

// ─── Slide data ───────────────────────────────────────────────────────────────

const SLIDES: Slide[] = [
  {
    title: '30+ brands & unbeatable offers',
    subtitle: 'Across fashion, home & everyday essentials',
    brands: [
      // Row 1
      { bg: '#C8102E', type: 'emoji', value: '🧳' },
      { bg: '#FFFFFF', type: 'emoji', value: '🛋️' },
      { bg: '#000000', type: 'text', value: 'ZARA', textColor: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: '2px' },
      // Row 2
      { bg: '#FFFFFF', type: 'emoji', value: '💄' },
      { bg: '#C8102E', type: 'emoji', value: '🔥', large: true },
      { bg: '#FFFFFF', type: 'emoji', value: '👕' },
      // Row 3
      { bg: '#000000', type: 'text', value: 'adidas', textColor: '#FFFFFF', fontSize: 8, fontWeight: '700', letterSpacing: '0.5px' },
      { bg: '#FFFFFF', type: 'emoji', value: '👟' },
      { bg: '#C8102E', type: 'text', value: "LEVI'S", textColor: '#FFFFFF', fontSize: 7, fontWeight: '800', letterSpacing: '1px' },
    ],
  },
  {
    title: 'Scan, shop, skip the queue!',
    subtitle: 'Browse on the app, scan in-store, pay instantly',
    brands: [
      { bg: '#C8102E', type: 'emoji', value: '👗' },
      { bg: '#FFFFFF', type: 'emoji', value: '🏡' },
      { bg: '#000000', type: 'emoji', value: '👔' },
      { bg: '#FFFFFF', type: 'emoji', value: '🎒' },
      { bg: '#C8102E', type: 'emoji', value: '⌚', large: true },
      { bg: '#FFFFFF', type: 'emoji', value: '💍' },
      { bg: '#000000', type: 'emoji', value: '🕶️' },
      { bg: '#FFFFFF', type: 'emoji', value: '👒' },
      { bg: '#C8102E', type: 'emoji', value: '👜' },
    ],
  },
  {
    title: 'Smart picks, powered by AI',
    subtitle: 'Find the right styles and deals, faster',
    brands: [
      { bg: '#C8102E', type: 'emoji', value: '🧴' },
      { bg: '#FFFFFF', type: 'emoji', value: '🌿' },
      { bg: '#000000', type: 'emoji', value: '📱' },
      { bg: '#FFFFFF', type: 'emoji', value: '🎮' },
      { bg: '#C8102E', type: 'emoji', value: '🎧', large: true },
      { bg: '#FFFFFF', type: 'emoji', value: '⚽' },
      { bg: '#000000', type: 'emoji', value: '🚴' },
      { bg: '#FFFFFF', type: 'emoji', value: '🎨' },
      { bg: '#C8102E', type: 'emoji', value: '🧸' },
    ],
  },
]

const GRID_ROWS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
]

// ─── BrandCircle ──────────────────────────────────────────────────────────────

function BrandCircle({ brand }: { brand: Brand }) {
  const size = brand.large ? 63 : 54
  const isWhite = brand.bg === '#FFFFFF'

  return (
    <div
      className={`rounded-full flex items-center justify-center shrink-0 ${
        isWhite ? 'shadow-[0_2px_8px_rgba(0,0,0,0.10)]' : ''
      }`}
      style={{
        width: size,
        height: size,
        backgroundColor: brand.bg,
        margin: 3,
      }}
    >
      {brand.type === 'emoji' ? (
        <span
          style={{ fontSize: brand.large ? 25 : 20, lineHeight: 1 }}
          role="img"
          aria-label={brand.value}
        >
          {brand.value}
        </span>
      ) : (
        <span
          style={{
            color: brand.textColor ?? '#FFFFFF',
            fontSize: brand.fontSize ?? 10,
            fontWeight: brand.fontWeight ?? '700',
            letterSpacing: brand.letterSpacing ?? '0',
            textAlign: 'center',
            lineHeight: 1.15,
            userSelect: 'none',
          }}
        >
          {brand.value}
        </span>
      )}
    </div>
  )
}

// ─── BrandCarousel ────────────────────────────────────────────────────────────

export default function BrandCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const indexRef = useRef(0)

  // Auto-rotate every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % SLIDES.length
      indexRef.current = next
      setActiveIndex(next)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full">
      {/* ── Slide track ─────────────────────────────────────── */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SLIDES.map((slide, i) => (
            <div
              key={i}
              className="min-w-full flex flex-col items-center px-5"
              aria-hidden={i !== activeIndex}
            >
              {/* Title — Avenir Medium 20px #2B2522, 4px below */}
              <h3
                className="text-center leading-tight whitespace-nowrap"
                style={{ fontSize: 20, fontWeight: 500, color: '#2B2522', marginBottom: 4 }}
              >
                {slide.title}
              </h3>

              {/* Subcopy — Avenir Regular 14px #575858, 40px below; nowrap forces single line */}
              <p
                className="text-center leading-snug whitespace-nowrap"
                style={{ fontSize: 14, fontWeight: 400, color: '#575858', marginBottom: 40 }}
              >
                {slide.subtitle}
              </p>

              {/* 3×3 Brand Grid — constrained to 193×193 px */}
              <div
                style={{
                  width: 193,
                  height: 193,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {GRID_ROWS.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="flex items-center justify-center"
                  >
                    {row.map((brandIdx) => (
                      <BrandCircle
                        key={brandIdx}
                        brand={slide.brands[brandIdx]}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Pagination dots — 40px above, 0px below (spacer handled by parent) */}
      <div
        className="flex justify-center items-center gap-1.5"
        style={{ marginTop: 40, marginBottom: 0 }}
        role="tablist"
        aria-label="Carousel pagination"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`Slide ${i + 1}`}
            onClick={() => {
              indexRef.current = i
              setActiveIndex(i)
            }}
            className="h-[7px] rounded-full transition-all duration-300 focus:outline-none"
            style={{
              width: i === activeIndex ? 20 : 7,
              backgroundColor: i === activeIndex ? '#E52125' : '#F5A6A8',
            }}
          />
        ))}
      </div>
    </div>
  )
}
