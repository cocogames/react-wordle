import { MAX_CHALLENGES, MAX_WORD_LENGTH } from '../../constants/settings'
import { CompletedRow } from './CompletedRow'
import { CurrentRow } from './CurrentRow'
import { EmptyRow } from './EmptyRow'

type Props = {
  guesses: string[]
  currentGuess: string
  isRevealing?: boolean
  currentRowClassName: string
}

export const Grid = ({
  guesses,
  currentGuess,
  isRevealing,
  currentRowClassName,
}: Props) => {
  const empties =
    guesses.length < MAX_CHALLENGES - 1
      ? Array.from(Array(MAX_CHALLENGES - 1 - guesses.length))
      : []

  return (
    <div
      className="word-grid"
      role="grid"
      aria-label="Guess board"
      aria-describedby="game-instructions"
      aria-rowcount={MAX_CHALLENGES}
      aria-colcount={MAX_WORD_LENGTH}
    >
      {guesses.map((guess, i) => (
        <CompletedRow
          key={i}
          guess={guess}
          isRevealing={isRevealing && guesses.length - 1 === i}
          rowIndex={i + 1}
        />
      ))}
      {guesses.length < MAX_CHALLENGES && (
        <CurrentRow
          guess={currentGuess}
          className={currentRowClassName}
          rowIndex={guesses.length + 1}
        />
      )}
      {empties.map((_, i) => (
        <EmptyRow key={i} rowIndex={guesses.length + i + 2} />
      ))}
    </div>
  )
}
