import { MAX_WORD_LENGTH } from '../../constants/settings'
import { Cell } from './Cell'

type Props = {
  rowIndex: number
}

export const EmptyRow = ({ rowIndex }: Props) => {
  const emptyCells = Array.from(Array(MAX_WORD_LENGTH))

  return (
    <div
      className="flex justify-center mb-1"
      role="row"
      aria-rowindex={rowIndex}
    >
      {emptyCells.map((_, i) => (
        <Cell key={i} position={i} isGridCell />
      ))}
    </div>
  )
}
