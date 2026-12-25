import classnames from 'classnames'

type Props = {
  settingName: string
  flag: boolean
  handleFlag: Function
  description?: string
}

export const SettingsToggle = ({
  settingName,
  flag,
  handleFlag,
  description,
}: Props) => {
  const toggleHolder = classnames(
    'settings-toggle w-14 h-8 flex shrink-0 items-center rounded-full p-1 duration-300 ease-in-out cursor-pointer'
  )
  const toggleButton = classnames(
    'settings-toggle-knob bg-white w-6 h-6 rounded-full transform duration-300 ease-in-out pointer-events-none',
    {
      'translate-x-6': flag,
    }
  )

  return (
    <>
      <div className="flex justify-between gap-4 py-3">
        <div className="text-gray-500 dark:text-gray-300 mt-2 text-left">
          <p className="leading-none">{settingName}</p>
          {description && (
            <p className="text-xs mt-1 text-gray-500 dark:text-gray-300">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={flag}
          aria-label={settingName}
          className={toggleHolder}
          onClick={() => handleFlag(!flag)}
        >
          <span className={toggleButton} />
        </button>
      </div>
    </>
  )
}
