import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { dictionaries, Locale, Messages } from '../constants/strings'

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  messages: Messages
}

export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => undefined,
  messages: dictionaries.en,
})
LocaleContext.displayName = 'LocaleContext'

export const useLocale = () => useContext(LocaleContext)

const getInitialLocale = (): Locale => {
  const stored = localStorage.getItem('locale')
  if (stored === 'en' || stored === 'zh') {
    return stored
  }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

const setMetaContent = (selector: string, content: string) => {
  document.querySelector(selector)?.setAttribute('content', content)
}

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)
  const messages = dictionaries[locale]

  const setLocale = useCallback((nextLocale: Locale) => {
    localStorage.setItem('locale', nextLocale)
    setLocaleState(nextLocale)
  }, [])

  useEffect(() => {
    document.documentElement.lang = messages.htmlLang
    document.title = messages.documentTitle
    setMetaContent('meta[name="description"]', messages.pageDescription)
    setMetaContent('meta[name="application-name"]', messages.gameTitle)
    setMetaContent(
      'meta[name="apple-mobile-web-app-title"]',
      messages.gameTitle
    )
    setMetaContent('meta[property="og:title"]', messages.documentTitle)
    setMetaContent(
      'meta[property="og:description"]',
      messages.socialDescription
    )
    setMetaContent('meta[property="og:site_name"]', messages.gameTitle)
    setMetaContent('meta[property="og:locale"]', messages.ogLocale)
    setMetaContent('meta[property="og:image:alt"]', messages.imageAlt)
    setMetaContent('meta[name="twitter:title"]', messages.documentTitle)
    setMetaContent(
      'meta[name="twitter:description"]',
      messages.socialDescription
    )
    setMetaContent('meta[name="twitter:image:alt"]', messages.imageAlt)
  }, [messages])

  const value = useMemo(
    () => ({ locale, setLocale, messages }),
    [locale, setLocale, messages]
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}
