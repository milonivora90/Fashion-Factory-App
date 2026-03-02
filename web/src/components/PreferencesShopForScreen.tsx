import React, { useState } from 'react'

const AVENIR: React.CSSProperties = {
  fontFamily: "'Avenir Next', 'Avenir', -apple-system, system-ui, sans-serif",
}

// ─── Outfit Mosaic ────────────────────────────────────────────────────────────
// Spec: canvas 328 × 238 px | card 65 × 75 px | row-gap 6 px
// 5 columns, left edges at x = n × 65.75 (so 5 × 65 fills 328 px)
// Each column has a vertical offset so images stagger naturally:
//   col1 y_start=26  col2 y_start=56  col3 y_start=0  col4 y_start=39  col5 y_start=16

const IMG_SRCS = {
  img33:      'https://www.figma.com/api/mcp/asset/a7ba45c8-c767-488f-a986-5180a678fca5',
  img36:      'https://www.figma.com/api/mcp/asset/024a497c-bc4a-4012-8a4e-3867cbd2af65',
  img38:      'https://www.figma.com/api/mcp/asset/1d826ed2-ba8a-419c-a624-fe5b9d5f665e',
  fallDenim:  'https://www.figma.com/api/mcp/asset/be4aa61a-9a58-4984-a293-29dcd13d602d',
  img37:      'https://www.figma.com/api/mcp/asset/e2cfb346-4543-4807-952f-6c6324aea507',
  highFashion:'https://www.figma.com/api/mcp/asset/8fe6f9c2-6d87-4b05-b867-bde634a4b86d',
  img39:      'https://www.figma.com/api/mcp/asset/03301b04-d25c-4692-b727-a8cdf771c259',
  menOutfits: 'https://www.figma.com/api/mcp/asset/cf473e28-b89b-433c-9fb9-85e8d8fc4e34',
  img34:      'https://www.figma.com/api/mcp/asset/8c285416-3545-4913-bc01-67f9c2a904e7',
  img35:      'https://www.figma.com/api/mcp/asset/6c921d80-96a6-41d9-abd5-dfc061855944',
  img40:      'https://www.figma.com/api/mcp/asset/ad5a181c-46d6-4293-be1f-bf08eb4d3247',
}

interface MosaicTile { src: string; x: number; y: number; o: number; bg?: string; flipX?: boolean }

// Layout: content width = 375 − 16 − 16 = 343 px | 5 cols + 4 gaps of 6 px
// Col width = (343 − 4×6) / 5 = 63.8 px | Col stride = 63.8 + 6 = 69.8 px
// Row stride = 75 + 6 = 81 px
const COL_W = 63.8
const C1 = 0, C2 = 69.8, C3 = 139.6, C4 = 209.4, C5 = 279.2

const MOSAIC_TILES: MosaicTile[] = [
  // ── Col 1 · 2 images · y_start = 26
  { src: IMG_SRCS.img33,      x: C1, y: 26,  o: 1,   bg: '#6b6b6b' },
  { src: IMG_SRCS.img36,      x: C1, y: 107, o: 0.3 },
  // ── Col 2 · 2 images · y_start = 56
  { src: IMG_SRCS.img38,      x: C2, y: 56,  o: 0.3 },
  { src: IMG_SRCS.fallDenim,  x: C2, y: 137, o: 1,   bg: '#6b6b6b' },
  // ── Col 3 · 3 images · y_start = 0
  { src: IMG_SRCS.img37,      x: C3, y: 0,   o: 0.3 },
  { src: IMG_SRCS.highFashion,x: C3, y: 81,  o: 1,   bg: '#6b6b6b' },
  { src: IMG_SRCS.img39,      x: C3, y: 162, o: 0.3 },
  // ── Col 4 · 2 images · y_start = 39
  { src: IMG_SRCS.menOutfits, x: C4, y: 39,  o: 1,   bg: '#6b6b6b' },
  { src: IMG_SRCS.img34,      x: C4, y: 120, o: 0.3 },
  // ── Col 5 · 2 images · y_start = 16
  { src: IMG_SRCS.img35,      x: C5, y: 16,  o: 0.3 },
  { src: IMG_SRCS.img40,      x: C5, y: 97,  o: 0.3, flipX: true },
]

function OutfitMosaic() {
  return (
    <div style={{ position: 'relative', width: '100%', height: 238 }}>
      {MOSAIC_TILES.map((tile, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: tile.x,
            top: tile.y,
            width: COL_W,
            height: 75,
            borderRadius: 6,
            overflow: 'hidden',
            backgroundColor: tile.bg ?? 'transparent',
          }}
        >
          <img
            src={tile.src}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: tile.o,
              transform: tile.flipX ? 'scaleX(-1)' : 'none',
              pointerEvents: 'none',
              display: 'block',
            }}
          />
        </div>
      ))}
    </div>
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

function ProgressStepsStep2({
  aboutYouCompleted,
  shopForCompleted,
  onGoToAboutYou,
}: {
  aboutYouCompleted: boolean
  shopForCompleted: boolean
  onGoToAboutYou?: () => void
}) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* Step 1 completed */}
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
              border: '1.5px solid #E52125',
              backgroundColor: '#E52125',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <StepTickIcon />
            </div>
          </button>
        ) : (
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            border: '1.5px solid #E52125',
            backgroundColor: 'transparent',
            flexShrink: 0, boxSizing: 'border-box',
          }} />
        )}

        {/* Connector 1 fully filled */}
        <div style={{
          flex: 1, height: 1.5,
          backgroundColor: '#FAD3D3',
          position: 'relative', overflow: 'hidden',
          borderRadius: 2,
        }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: '100%', backgroundColor: '#E52125',
            borderRadius: 2,
          }} />
        </div>

        {/* Step 2 current */}
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          border: '1.5px solid #E52125',
          backgroundColor: shopForCompleted ? '#E52125' : '#FFFFFF',
          flexShrink: 0, boxSizing: 'border-box',
          display: shopForCompleted ? 'flex' : 'block',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {shopForCompleted && (
            <StepTickIcon />
          )}
        </div>

        {/* Connector 2 base */}
        <div style={{ flex: 1, height: 1.5, backgroundColor: '#FAD3D3', borderRadius: 2 }} />

        {/* Step 3 future */}
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          border: '1.5px solid #FAD3D3',
          backgroundColor: 'transparent',
          flexShrink: 0, boxSizing: 'border-box',
        }} />
      </div>

      <div style={{ display: 'flex', marginTop: 8, alignItems: 'center', minHeight: 16 }}>
        {aboutYouCompleted ? (
          <button
            type="button"
            onClick={onGoToAboutYou}
            className="focus:outline-none"
            style={{
              flex: 1, fontSize: 12,
              fontWeight: 500,
              color: '#2B2522',
              textAlign: 'left', lineHeight: '16px',
              background: 'none', border: 'none', padding: 0, cursor: 'pointer',
              ...AVENIR,
            }}
          >
            About you
          </button>
        ) : (
          <span style={{
            flex: 1, fontSize: 12,
            fontWeight: 400,
            color: '#777676',
            textAlign: 'left', lineHeight: '16px', ...AVENIR,
          }}>
            About you
          </span>
        )}
        <span style={{
          flex: 1, fontSize: 12,
          fontWeight: shopForCompleted ? 500 : 400,
          color: shopForCompleted ? '#2B2522' : '#777676',
          textAlign: 'center', lineHeight: '16px', ...AVENIR,
        }}>
          Shop for
        </span>
        <span style={{ flex: 1, fontSize: 12, fontWeight: 400, color: '#777676', textAlign: 'right', lineHeight: '16px', ...AVENIR }}>
          Brands
        </span>
      </div>
    </div>
  )
}

type TabKey = 'Womenswear' | 'Menswear' | 'Kidswear' | 'All'

interface PreferencesShopForScreenProps {
  onBack?: () => void
  onContinue?: () => void
  onGoToAboutYou?: () => void
  // Persisted state
  initialTab?: string | null
  onTabChange?: (tab: TabKey | null) => void
  aboutYouCompleted?: boolean
  shopForCompleted?: boolean
}

export default function PreferencesShopForScreen({
  onBack, onContinue, onGoToAboutYou,
  initialTab = 'Womenswear', onTabChange,
  aboutYouCompleted = true,
  shopForCompleted = false,
}: PreferencesShopForScreenProps) {
  const [activeTab, setActiveTab] = useState<TabKey | null>(
    (initialTab as TabKey | null) ?? 'Womenswear'
  )

  // CTA is active only when a tab is selected
  const isFormValid = activeTab !== null

  // Tapping the active tab deselects it; tapping another selects it
  function handleTabPress(key: TabKey) {
    setActiveTab(prev => {
      const next = prev === key ? null : key
      onTabChange?.(next)
      return next
    })
  }

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'Womenswear', label: 'Womenswear' },
    { key: 'Menswear', label: 'Menswear' },
    { key: 'Kidswear', label: 'Kidswear' },
    { key: 'All', label: 'All' },
  ]

  return (
    <div className="h-full flex flex-col relative" style={AVENIR}>
      {/* Header */}
      <div style={{
        backgroundColor: '#FEF4F4', height: 60,
        display: 'flex', alignItems: 'center',
        paddingLeft: 16, paddingRight: 16, flexShrink: 0,
        position: 'relative',
        gap: 8,
      }}>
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
          Enter Preferences
        </span>
        <button
          type="button"
          onClick={onBack}
          className="focus:outline-none"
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

      {/* Content */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        backgroundColor: '#FFFFFF', paddingLeft: 16, paddingRight: 16,
      }}>
        <div style={{ height: 24 }} />

        <ProgressStepsStep2
          aboutYouCompleted={aboutYouCompleted}
          shopForCompleted={shopForCompleted}
          onGoToAboutYou={onGoToAboutYou}
        />

        <div style={{ height: 32 }} />

        {/* Promo banner */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF5F6 0%, #FFF0F2 100%)',
          borderRadius: 16, height: 54, boxSizing: 'border-box', padding: 12,
          display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: '0 0 0 1px rgba(229, 33, 37, 0.1)', flexShrink: 0,
        }}>
          <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1 }}>🎁</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#2B2522', lineHeight: 1.3 }}>
            Complete your profile & enjoy ₹300 off!
          </span>
        </div>

        <div style={{ height: 32 }} />

        <h2 style={{ fontSize: 20, fontWeight: 500, color: '#2B2522', margin: 0, marginBottom: 4, lineHeight: 1.3 }}>
          Who do you shop for most?
        </h2>
        <p style={{ fontSize: 14, fontWeight: 400, color: '#575858', margin: 0, lineHeight: 1.4 }}>
          We&apos;ll highlight the right things for you
        </p>

        <div style={{ height: 32 }} />

        {/* Tabs — first 3 grow to fill; "All" natural width */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {tabs.map(tab => {
            const active = activeTab === tab.key
            const isAll = tab.key === 'All'
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabPress(tab.key)}
                className="focus:outline-none"
                style={{
                  ...(isAll ? {} : { flex: 1 }),
                  padding: isAll ? '6px 10px' : '6px 10px',
                  borderRadius: 8,
                  border: `1px solid ${active ? '#E52125' : '#E2E0E0'}`,
                  backgroundColor: '#FFFFFF',
                  color: active ? '#E52125' : '#2B2522',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Outfit mosaic — from Figma node 3357:251330 */}
        <div style={{ marginBottom: 24 }}>
          <OutfitMosaic />
        </div>

        <div style={{ flex: 1 }} />

        <button
          type="button"
          disabled={!isFormValid}
          onClick={onContinue}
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
    </div>
  )
}
