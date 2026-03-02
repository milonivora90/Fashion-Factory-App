import React, { useState, useEffect } from 'react'
import LoginScreen from './components/LoginScreen'
import OTPScreen from './components/OTPScreen'
import PreferencesScreen from './components/PreferencesScreen'
import PreferencesShopForScreen from './components/PreferencesShopForScreen'
import PreferencesBrandsScreen from './components/PreferencesBrandsScreen'

type Screen = 'login' | 'otp' | 'preferences' | 'preferencesShopFor' | 'preferencesBrands'

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => {
    if (typeof window === 'undefined') return 'login'
    const saved = window.localStorage.getItem('ff_current_screen') as Screen | null
    const validScreens: Screen[] = ['login', 'otp', 'preferences', 'preferencesShopFor', 'preferencesBrands']
    return saved && validScreens.includes(saved) ? saved : 'login'
  })

  const [phone, setPhone] = useState(() => {
    if (typeof window === 'undefined') return ''
    return window.localStorage.getItem('ff_phone') ?? ''
  })

  // ── Lifted preferences state — persists as user navigates between steps ──
  const [prefEmail, setPrefEmail] = useState(() => {
    if (typeof window === 'undefined') return ''
    return window.localStorage.getItem('ff_pref_email') ?? ''
  })
  const [prefDob, setPrefDob] = useState(() => {
    if (typeof window === 'undefined') return ''
    return window.localStorage.getItem('ff_pref_dob') ?? ''
  })
  const [prefAnniversary, setPrefAnniversary] = useState(() => {
    if (typeof window === 'undefined') return ''
    return window.localStorage.getItem('ff_pref_anniversary') ?? ''
  })
  const [shopForTab, setShopForTab] = useState<string | null>(() => {
    if (typeof window === 'undefined') return 'Womenswear'
    return window.localStorage.getItem('ff_shop_for_tab') ?? 'Womenswear'
  })
  const [selectedBrandIds, setSelectedBrandIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    const raw = window.localStorage.getItem('ff_selected_brand_ids')
    if (!raw) return []
    try {
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })
  const [aboutYouCompleted, setAboutYouCompleted] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('ff_about_you_completed') === '1'
  })
  const [shopForCompleted, setShopForCompleted] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('ff_shop_for_completed') === '1'
  })

  // Welcome toast — shown only once, triggered by OTP success
  const [showWelcomeToast, setShowWelcomeToast] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_current_screen', screen)
  }, [screen])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_phone', phone)
  }, [phone])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_pref_email', prefEmail)
  }, [prefEmail])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_pref_dob', prefDob)
  }, [prefDob])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_pref_anniversary', prefAnniversary)
  }, [prefAnniversary])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_shop_for_tab', shopForTab ?? '')
  }, [shopForTab])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_selected_brand_ids', JSON.stringify(selectedBrandIds))
  }, [selectedBrandIds])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_about_you_completed', aboutYouCompleted ? '1' : '0')
  }, [aboutYouCompleted])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('ff_shop_for_completed', shopForCompleted ? '1' : '0')
  }, [shopForCompleted])

  return (
    <div className="min-h-screen sm:bg-slate-200 flex sm:items-center sm:justify-center sm:p-6">
      <div
        className="
          w-full sm:max-w-[375px]
          h-[800px]
          overflow-hidden
          sm:rounded-[44px] sm:shadow-2xl
        "
      >
        {screen === 'login' ? (
          <LoginScreen
            onContinue={(ph) => { setPhone(ph); setScreen('otp') }}
          />
        ) : screen === 'otp' ? (
          <OTPScreen
            phone={phone}
            onBack={() => setScreen('login')}
            onSuccess={() => {
              setShowWelcomeToast(true)   // trigger toast exactly once
              setScreen('preferences')
            }}
          />
        ) : screen === 'preferences' ? (
          <PreferencesScreen
            onBack={() => setScreen('otp')}
            onSkip={() => setScreen('login')}
            onContinue={() => {
              setAboutYouCompleted(true)
              setScreen('preferencesShopFor')
            }}
            initialEmail={prefEmail}
            initialDob={prefDob}
            initialAnniversary={prefAnniversary}
            onValuesChange={(e, d, a) => { setPrefEmail(e); setPrefDob(d); setPrefAnniversary(a) }}
            showWelcomeToast={showWelcomeToast}
            onToastDismissed={() => setShowWelcomeToast(false)}
            isStepCompleted={aboutYouCompleted}
          />
        ) : screen === 'preferencesShopFor' ? (
          <PreferencesShopForScreen
            onBack={() => setScreen('preferences')}
            onGoToAboutYou={() => setScreen('preferences')}
            onContinue={() => {
              setShopForCompleted(true)
              setScreen('preferencesBrands')
            }}
            initialTab={shopForTab}
            onTabChange={setShopForTab}
            aboutYouCompleted={aboutYouCompleted}
            shopForCompleted={shopForCompleted}
          />
        ) : (
          <PreferencesBrandsScreen
            onBack={() => setScreen('preferencesShopFor')}
            onGoToAboutYou={() => setScreen('preferences')}
            onGoToShopFor={() => setScreen('preferencesShopFor')}
            onContinue={() => { /* done — home TBD */ }}
            initialSelectedBrandIds={selectedBrandIds}
            onSelectionChange={setSelectedBrandIds}
            aboutYouCompleted={aboutYouCompleted}
            shopForCompleted={shopForCompleted}
          />
        )}
      </div>
    </div>
  )
}
