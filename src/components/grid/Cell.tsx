import { CharStatus } from '../../lib/statuses'
import classnames from 'classnames'
import { REVEAL_TIME_MS } from '../../constants/settings'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  value?: string
  status?: CharStatus
  isRevealing?: boolean
  isCompleted?: boolean
  position?: number
  isGridCell?: boolean
}

export const Cell = ({
  value,
  status,
  isRevealing,
  isCompleted,
  position = 0,
  isGridCell = false,
}: Props) => {
  const { messages } = useLocale()
  const isFilled = value && !isCompleted
  const shouldReveal = isRevealing && isCompleted
  const animationDelay = `${position * REVEAL_TIME_MS}ms`

  const classes = classnames('game-cell', {
    filled: value && !status,
    absent: status === 'absent',
    correct: status === 'correct',
    present: status === 'present',
    'cell-fill-animation': isFilled,
    'cell-reveal': shouldReveal,
  })

  const statusLabel =
    status === 'correct'
      ? messages.correctSpot
      : status === 'present'
      ? messages.presentSpot
      : status === 'absent'
      ? messages.absentSpot
      : ''
  const cellLabel = `${
    value ? messages.letter(value) : messages.emptyCell
  }${statusLabel}`

  return (
    <div
      className={classes}
      style={{ animationDelay }}
      role={isGridCell ? 'gridcell' : undefined}
      aria-label={isGridCell ? cellLabel : undefined}
      aria-colindex={isGridCell ? position + 1 : undefined}
    >
      <div className="letter-container" style={{ animationDelay }}>
        {value}
      </div>
    </div>
  )
}
