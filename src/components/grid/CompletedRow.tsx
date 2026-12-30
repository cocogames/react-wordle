import { getGuessStatuses } from '../../lib/statuses'
import { Cell } from './Cell'
import { unicodeSplit } from '../../lib/words'

type Props = {
  guess: string
  isRevealing?: boolean
  rowIndex: number
}

export const CompletedRow = ({ guess, isRevealing, rowIndex }: Props) => {
  const statuses = getGuessStatuses(guess)
  const splitGuess = unicodeSplit(guess)

  return (
    <div
      className="flex justify-center mb-1"
      role="row"
      aria-rowindex={rowIndex}
    >
      {splitGuess.map((letter, i) => (
        <Cell
          key={i}
          value={letter}
          status={statuses[i]}
          position={i}
          isRevealing={isRevealing}
          isGridCell
          isCompleted
        />
      ))}
    </div>
  )
}
