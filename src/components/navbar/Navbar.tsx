import {
  ChartBarIcon,
  CogIcon,
  InformationCircleIcon,
  TranslateIcon,
} from '@heroicons/react/outline'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  setIsInfoModalOpen: (value: boolean) => void
  setIsStatsModalOpen: (value: boolean) => void
  setIsSettingsModalOpen: (value: boolean) => void
}

export const Navbar = ({
  setIsInfoModalOpen,
  setIsStatsModalOpen,
  setIsSettingsModalOpen,
}: Props) => {
  const { locale, setLocale, messages } = useLocale()

  return (
    <header className="navbar">
      <nav className="navbar-content" aria-label={messages.gameControls}>
        <h1 id="game-title" className="navbar-brand">
          <span className="brand-seal" aria-hidden="true">
            {messages.brandMark}
          </span>
          <span className="brand-name">{messages.gameTitle}</span>
          <span className="brand-subtitle">{messages.brandSubtitle}</span>
        </h1>
        <div className="right-icons">
          <button
            type="button"
            className="language-switch"
            aria-label={messages.switchLanguage}
            title={messages.switchLanguage}
            onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
          >
            <TranslateIcon className="h-5 w-5" aria-hidden="true" />
            <span aria-hidden="true">{messages.languageTarget}</span>
          </button>
          <button
            type="button"
            className="nav-icon"
            aria-label={messages.howToPlay}
            aria-haspopup="dialog"
            onClick={() => setIsInfoModalOpen(true)}
          >
            <InformationCircleIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="nav-icon"
            aria-label={messages.statistics}
            aria-haspopup="dialog"
            onClick={() => setIsStatsModalOpen(true)}
          >
            <ChartBarIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="nav-icon"
            aria-label={messages.settings}
            aria-haspopup="dialog"
            onClick={() => setIsSettingsModalOpen(true)}
          >
            <CogIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  )
}
