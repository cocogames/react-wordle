import Countdown from 'react-countdown'
import { StatBar } from '../stats/StatBar'
import { Histogram } from '../stats/Histogram'
import { GameStats } from '../../lib/localStorage'
import { shareStatus } from '../../lib/share'
import { tomorrow } from '../../lib/words'
import { BaseModal } from './BaseModal'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  isOpen: boolean
  handleClose: () => void
  guesses: string[]
  gameStats: GameStats
  isGameLost: boolean
  isGameWon: boolean
  handleShare: () => void
  isHardMode: boolean
  isDarkMode: boolean
  isHighContrastMode: boolean
}

export const StatsModal = ({
  isOpen,
  handleClose,
  guesses,
  gameStats,
  isGameLost,
  isGameWon,
  handleShare,
  isHardMode,
  isDarkMode,
  isHighContrastMode,
}: Props) => {
  const { messages } = useLocale()

  return (
    <BaseModal
      title={messages.statistics}
      isOpen={isOpen}
      handleClose={handleClose}
    >
      <StatBar gameStats={gameStats} />
      {gameStats.totalGames <= 0 ? (
        <p className="stats-empty">{messages.noStats}</p>
      ) : (
        <>
          <h3 className="stats-heading">{messages.guessDistribution}</h3>
          <Histogram gameStats={gameStats} />
        </>
      )}
      {(isGameLost || isGameWon) && (
        <div className="stats-actions">
          <div className="next-word">
            <h4>{messages.newWordIn}</h4>
            <Countdown date={tomorrow} daysInHours={true} />
          </div>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              shareStatus(
                guesses,
                isGameLost,
                isHardMode,
                isDarkMode,
                isHighContrastMode,
                messages.gameTitle
              )
              handleShare()
            }}
          >
            {messages.share}
          </button>
        </div>
      )}
    </BaseModal>
  )
}
