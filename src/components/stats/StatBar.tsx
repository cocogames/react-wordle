import { GameStats } from '../../lib/localStorage'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  gameStats: GameStats
}

const StatItem = ({
  label,
  value,
}: {
  label: string
  value: string | number
}) => {
  return (
    <div className="stat-item">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export const StatBar = ({ gameStats }: Props) => {
  const { messages } = useLocale()

  return (
    <div className="stats-grid">
      <StatItem label={messages.totalTries} value={gameStats.totalGames} />
      <StatItem
        label={messages.successRate}
        value={`${gameStats.successRate}%`}
      />
      <StatItem
        label={messages.currentStreak}
        value={gameStats.currentStreak}
      />
      <StatItem label={messages.bestStreak} value={gameStats.bestStreak} />
    </div>
  )
}
