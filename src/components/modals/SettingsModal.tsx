import { BaseModal } from './BaseModal'
import { SettingsToggle } from './SettingsToggle'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  isOpen: boolean
  handleClose: () => void
  isHardMode: boolean
  handleHardMode: Function
  isDarkMode: boolean
  handleDarkMode: Function
  isHighContrastMode: boolean
  handleHighContrastMode: Function
}

export const SettingsModal = ({
  isOpen,
  handleClose,
  isHardMode,
  handleHardMode,
  isDarkMode,
  handleDarkMode,
  isHighContrastMode,
  handleHighContrastMode,
}: Props) => {
  const { messages } = useLocale()

  return (
    <BaseModal
      title={messages.settings}
      isOpen={isOpen}
      handleClose={handleClose}
    >
      <div className="settings-group">
        <SettingsToggle
          settingName={messages.hardMode}
          flag={isHardMode}
          handleFlag={handleHardMode}
          description={messages.hardModeDescription}
        />
        <SettingsToggle
          settingName={messages.darkMode}
          flag={isDarkMode}
          handleFlag={handleDarkMode}
          description={messages.darkModeDescription}
        />
        <SettingsToggle
          settingName={messages.highContrastMode}
          flag={isHighContrastMode}
          handleFlag={handleHighContrastMode}
          description={messages.highContrastDescription}
        />
      </div>
    </BaseModal>
  )
}
