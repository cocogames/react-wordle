import { useEffect, useRef, useState } from 'react'
import { Grid } from './components/grid/Grid'
import { Keyboard } from './components/keyboard/Keyboard'
import { InfoModal } from './components/modals/InfoModal'
import { StatsModal } from './components/modals/StatsModal'
import { SettingsModal } from './components/modals/SettingsModal'
import { useLocale } from './context/LocaleContext'
import {
  MAX_WORD_LENGTH,
  MAX_CHALLENGES,
  REVEAL_TIME_MS,
  GAME_LOST_INFO_DELAY,
  WELCOME_INFO_MODAL_MS,
} from './constants/settings'
import {
  isWordInWordList,
  preloadValidGuesses,
  isWinningWord,
  solution,
  findFirstUnusedReveal,
  unicodeLength,
} from './lib/words'
import { addStatsForCompletedGame, loadStats } from './lib/stats'
import {
  loadGameStateFromLocalStorage,
  saveGameStateToLocalStorage,
  setStoredIsHighContrastMode,
  getStoredIsHighContrastMode,
} from './lib/localStorage'
import { default as GraphemeSplitter } from 'grapheme-splitter'

import './App.css'
import { AlertContainer } from './components/alerts/AlertContainer'
import { useAlert } from './context/AlertContext'
import { Navbar } from './components/navbar/Navbar'

function App() {
  const prefersDarkMode = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches

  const { messages } = useLocale()
  const { showError: showErrorAlert, showSuccess: showSuccessAlert } =
    useAlert()
  const submitLock = useRef(false)
  const [currentGuess, setCurrentGuess] = useState('')
  const [isGameWon, setIsGameWon] = useState(false)
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [currentRowClass, setCurrentRowClass] = useState('')
  const [isGameLost, setIsGameLost] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('theme')
      ? localStorage.getItem('theme') === 'dark'
      : prefersDarkMode
      ? true
      : false
  )
  const [isHighContrastMode, setIsHighContrastMode] = useState(
    getStoredIsHighContrastMode()
  )
  const [isRevealing, setIsRevealing] = useState(false)
  const [guesses, setGuesses] = useState<string[]>(() => {
    const loaded = loadGameStateFromLocalStorage()
    if (loaded?.solution !== solution) {
      return []
    }
    const gameWasWon = loaded.guesses.includes(solution)
    if (gameWasWon) {
      setIsGameWon(true)
    }
    if (loaded.guesses.length === MAX_CHALLENGES && !gameWasWon) {
      setIsGameLost(true)
      showErrorAlert(messages.correctWord(solution), {
        persist: true,
      })
    }
    return loaded.guesses
  })

  const [stats, setStats] = useState(() => loadStats())

  const [isHardMode, setIsHardMode] = useState(
    localStorage.getItem('gameMode')
      ? localStorage.getItem('gameMode') === 'hard'
      : false
  )

  useEffect(() => {
    const preload = () => {
      void preloadValidGuesses()
    }
    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(preload, { timeout: 4000 })
      return () => window.cancelIdleCallback(idleId)
    }
    const timeoutId = window.setTimeout(preload, 2000)
    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    // if no game state on load,
    // show the user the how-to info modal
    if (!loadGameStateFromLocalStorage()) {
      setTimeout(() => {
        setIsInfoModalOpen(true)
      }, WELCOME_INFO_MODAL_MS)
    }
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    if (isHighContrastMode) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
  }, [isDarkMode, isHighContrastMode])

  const handleDarkMode = (isDark: boolean) => {
    setIsDarkMode(isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }

  const handleHardMode = (isHard: boolean) => {
    if (guesses.length === 0 || localStorage.getItem('gameMode') === 'hard') {
      setIsHardMode(isHard)
      localStorage.setItem('gameMode', isHard ? 'hard' : 'normal')
    } else {
      showErrorAlert(messages.hardModeAlert)
    }
  }

  const handleHighContrastMode = (isHighContrast: boolean) => {
    setIsHighContrastMode(isHighContrast)
    setStoredIsHighContrastMode(isHighContrast)
  }

  const clearCurrentRowClass = () => {
    setCurrentRowClass('')
  }

  useEffect(() => {
    saveGameStateToLocalStorage({ guesses, solution })
  }, [guesses])

  useEffect(() => {
    if (isGameWon) {
      const winMessage =
        messages.winMessages[
          Math.floor(Math.random() * messages.winMessages.length)
        ]
      const delayMs = REVEAL_TIME_MS * MAX_WORD_LENGTH

      showSuccessAlert(winMessage, {
        delayMs,
        onClose: () => setIsStatsModalOpen(true),
      })
    }

    if (isGameLost) {
      setTimeout(() => {
        setIsStatsModalOpen(true)
      }, GAME_LOST_INFO_DELAY)
    }
  }, [isGameWon, isGameLost, showSuccessAlert])

  const onChar = (value: string) => {
    if (submitLock.current) {
      return
    }
    if (
      unicodeLength(`${currentGuess}${value}`) <= MAX_WORD_LENGTH &&
      guesses.length < MAX_CHALLENGES &&
      !isGameWon
    ) {
      setCurrentGuess(`${currentGuess}${value}`)
    }
  }

  const onDelete = () => {
    if (submitLock.current) {
      return
    }
    setCurrentGuess(
      new GraphemeSplitter().splitGraphemes(currentGuess).slice(0, -1).join('')
    )
  }

  const onEnter = async () => {
    if (submitLock.current || isGameWon || isGameLost) {
      return
    }

    const guess = currentGuess
    if (!(unicodeLength(guess) === MAX_WORD_LENGTH)) {
      setCurrentRowClass('jiggle')
      return showErrorAlert(messages.notEnoughLetters, {
        onClose: clearCurrentRowClass,
      })
    }

    submitLock.current = true
    try {
      let isValid: boolean
      try {
        isValid = await isWordInWordList(guess)
      } catch {
        setCurrentRowClass('jiggle')
        return showErrorAlert(messages.validationUnavailable, {
          onClose: clearCurrentRowClass,
        })
      }

      if (!isValid) {
        setCurrentRowClass('jiggle')
        return showErrorAlert(messages.wordNotFound, {
          onClose: clearCurrentRowClass,
        })
      }

      // enforce hard mode - all guesses must contain all previously revealed letters
      if (isHardMode) {
        const firstMissingReveal = findFirstUnusedReveal(guess, guesses, {
          wrongSpot: messages.wrongSpot,
          notContained: messages.notContained,
        })
        if (firstMissingReveal) {
          setCurrentRowClass('jiggle')
          return showErrorAlert(firstMissingReveal, {
            onClose: clearCurrentRowClass,
          })
        }
      }

      setIsRevealing(true)
      // turn this back off after all
      // chars have been revealed
      setTimeout(() => {
        setIsRevealing(false)
      }, REVEAL_TIME_MS * MAX_WORD_LENGTH)

      const winningWord = isWinningWord(guess)

      if (
        unicodeLength(guess) === MAX_WORD_LENGTH &&
        guesses.length < MAX_CHALLENGES &&
        !isGameWon
      ) {
        setGuesses([...guesses, guess])
        setCurrentGuess('')

        if (winningWord) {
          setStats(addStatsForCompletedGame(stats, guesses.length))
          return setIsGameWon(true)
        }

        if (guesses.length === MAX_CHALLENGES - 1) {
          setStats(addStatsForCompletedGame(stats, guesses.length + 1))
          setIsGameLost(true)
          showErrorAlert(messages.correctWord(solution), {
            persist: true,
            delayMs: REVEAL_TIME_MS * MAX_WORD_LENGTH + 1,
          })
        }
      }
    } finally {
      submitLock.current = false
    }
  }

  return (
    <div className="game-app">
      <a className="skip-link" href="#wordle-game">
        {messages.skipToGame}
      </a>
      <Navbar
        setIsInfoModalOpen={setIsInfoModalOpen}
        setIsStatsModalOpen={setIsStatsModalOpen}
        setIsSettingsModalOpen={setIsSettingsModalOpen}
      />
      <main id="wordle-game" className="game-main" tabIndex={-1}>
        <div className="workbench">
          <section className="game-board" aria-labelledby="puzzle-heading">
            <div className="board-heading">
              <div>
                <h2 id="puzzle-heading">{messages.puzzleHeading}</h2>
                <p id="game-instructions">{messages.puzzleInstruction}</p>
              </div>
              <span className="guess-count">
                {guesses.length}/{MAX_CHALLENGES} {messages.guessesLabel}
              </span>
            </div>
            <Grid
              guesses={guesses}
              currentGuess={currentGuess}
              isRevealing={isRevealing}
              currentRowClassName={currentRowClass}
            />
          </section>
          <section
            className="keyboard-panel"
            aria-labelledby="keyboard-heading"
          >
            <div className="keyboard-header">
              <h2 id="keyboard-heading">{messages.keyboardHeading}</h2>
              {isHardMode && (
                <span className="mode-badge">{messages.hardModeActive}</span>
              )}
            </div>
            <Keyboard
              onChar={onChar}
              onDelete={onDelete}
              onEnter={onEnter}
              guesses={guesses}
              isRevealing={isRevealing}
            />
            <p className="keyboard-hint">{messages.keyboardHint}</p>
          </section>
        </div>
      </main>
      <InfoModal
        isOpen={isInfoModalOpen}
        handleClose={() => setIsInfoModalOpen(false)}
      />
      <StatsModal
        isOpen={isStatsModalOpen}
        handleClose={() => setIsStatsModalOpen(false)}
        guesses={guesses}
        gameStats={stats}
        isGameLost={isGameLost}
        isGameWon={isGameWon}
        handleShare={() => showSuccessAlert(messages.gameCopied)}
        isHardMode={isHardMode}
        isDarkMode={isDarkMode}
        isHighContrastMode={isHighContrastMode}
      />
      <SettingsModal
        isOpen={isSettingsModalOpen}
        handleClose={() => setIsSettingsModalOpen(false)}
        isHardMode={isHardMode}
        handleHardMode={handleHardMode}
        isDarkMode={isDarkMode}
        handleDarkMode={handleDarkMode}
        isHighContrastMode={isHighContrastMode}
        handleHighContrastMode={handleHighContrastMode}
      />
      <AlertContainer />
    </div>
  )
}

export default App
