import { ReactNode } from 'react'
import classnames from 'classnames'
import { CharStatus } from '../../lib/statuses'
import { MAX_WORD_LENGTH, REVEAL_TIME_MS } from '../../constants/settings'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  children?: ReactNode
  value: string
  width?: number
  status?: CharStatus
  onClick: (value: string) => void
  isRevealing?: boolean
}

export const Key = ({
  children,
  status,
  width = 40,
  value,
  onClick,
  isRevealing,
}: Props) => {
  const { messages } = useLocale()
  const keyDelayMs = REVEAL_TIME_MS * MAX_WORD_LENGTH

  const classes = classnames('game-key', {
    revealing: isRevealing,
  })

  const styles = {
    transitionDelay: isRevealing ? `${keyDelayMs}ms` : 'unset',
    width: `${width}px`,
    height: '58px',
  }

  const statusLabel =
    status === 'correct'
      ? messages.correctSpot
      : status === 'present'
      ? messages.presentSpot
      : status === 'absent'
      ? messages.absentSpot
      : ''
  const keyLabel =
    value === 'ENTER'
      ? messages.submitGuess
      : value === 'DELETE'
      ? messages.deleteLastLetter
      : `${messages.letter(value)}${statusLabel}`

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    onClick(value)
    event.currentTarget.blur()
  }

  return (
    <button
      type="button"
      style={styles}
      className={classes}
      data-status={status}
      data-action={
        value === 'ENTER' ? 'enter' : value === 'DELETE' ? 'delete' : undefined
      }
      aria-label={keyLabel}
      onClick={handleClick}
    >
      {children || value}
    </button>
  )
}
