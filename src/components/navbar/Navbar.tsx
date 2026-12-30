import {
  ChartBarIcon,
  CogIcon,
  InformationCircleIcon,
} from '@heroicons/react/outline'
import { GAME_TITLE } from '../../constants/strings'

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
  return (
    <header className="navbar">
      <nav className="navbar-content px-4 sm:px-5" aria-label="Game controls">
        <button
          type="button"
          className="nav-icon"
          aria-label="How to play"
          aria-haspopup="dialog"
          onClick={() => setIsInfoModalOpen(true)}
        >
          <InformationCircleIcon className="h-6 w-6" aria-hidden="true" />
        </button>
        <h1 id="game-title" className="navbar-brand">
          <span className="brand-seal" aria-hidden="true">
            L
          </span>
          <span>{GAME_TITLE}</span>
        </h1>
        <div className="right-icons">
          <button
            type="button"
            className="nav-icon"
            aria-label="Statistics"
            aria-haspopup="dialog"
            onClick={() => setIsStatsModalOpen(true)}
          >
            <ChartBarIcon className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="nav-icon"
            aria-label="Settings"
            aria-haspopup="dialog"
            onClick={() => setIsSettingsModalOpen(true)}
          >
            <CogIcon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  )
}
