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
    <div className="navbar">
      <div className="navbar-content px-4 sm:px-5">
        <button
          type="button"
          className="nav-icon"
          aria-label="How to play"
          onClick={() => setIsInfoModalOpen(true)}
        >
          <InformationCircleIcon className="h-6 w-6" />
        </button>
        <h1 className="navbar-brand">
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
            onClick={() => setIsStatsModalOpen(true)}
          >
            <ChartBarIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="nav-icon"
            aria-label="Settings"
            onClick={() => setIsSettingsModalOpen(true)}
          >
            <CogIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  )
}
