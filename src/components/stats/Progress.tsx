type Props = {
  index: number
  size: number
  label: string
}

export const Progress = ({ index, size, label }: Props) => {
  return (
    <div className="flex justify-left m-1">
      <div className="items-center justify-center w-2">{index + 1}</div>
      <div className="histogram-track w-full ml-2">
        <div
          style={{ width: `${5 + size}%` }}
          className="histogram-bar text-xs font-medium text-center px-1.5 py-0.5"
        >
          {label}
        </div>
      </div>
    </div>
  )
}
