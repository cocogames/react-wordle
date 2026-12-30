import { MAX_WORD_LENGTH } from '../../constants/settings'
import { Cell } from './Cell'
import { unicodeSplit } from '../../lib/words'

type Props = {
  guess: string
  className: string
  rowIndex: number
}

export const CurrentRow = ({ guess, className, rowIndex }: Props) => {
  const splitGuess = unicodeSplit(guess)
  const emptyCells = Array.from(Array(MAX_WORD_LENGTH - splitGuess.length))
  const classes = `flex justify-center mb-1 ${className}`

  return (
    <div className={classes} role="row" aria-rowindex={rowIndex}>
      {splitGuess.map((letter, i) => (
        <Cell key={i} value={letter} position={i} isGridCell />
      ))}
      {emptyCells.map((_, i) => (
        <Cell key={i} position={splitGuess.length + i} isGridCell />
      ))}
    </div>
  )
}
