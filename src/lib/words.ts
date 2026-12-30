import { WORDS } from '../constants/wordlist'
import { dictionaries } from '../constants/strings'
import { getGuessStatuses } from './statuses'
import { default as GraphemeSplitter } from 'grapheme-splitter'

const ANSWER_WORD_SET = new Set(WORDS)
let validGuessPromise: Promise<Set<string>> | undefined

export const preloadValidGuesses = () => {
  if (!validGuessPromise) {
    validGuessPromise = import('../constants/validGuesses').then(
      ({ VALID_GUESSES }) => new Set(VALID_GUESSES)
    )
  }
  return validGuessPromise
}

export const isWordInWordList = async (word: string) => {
  const normalizedWord = localeAwareLowerCase(word)
  if (ANSWER_WORD_SET.has(normalizedWord)) {
    return true
  }
  const validGuesses = await preloadValidGuesses()
  return validGuesses.has(normalizedWord)
}

type RevealMessages = {
  wrongSpot: (letter: string, position: number) => string
  notContained: (letter: string) => string
}

export const isWinningWord = (word: string) => {
  return solution === word
}

// build a set of previously revealed letters - present and correct
// guess must use correct letters in that space and any other revealed letters
// also check if all revealed instances of a letter are used (i.e. two C's)
export const findFirstUnusedReveal = (
  word: string,
  guesses: string[],
  messages: RevealMessages = dictionaries.en
) => {
  if (guesses.length === 0) {
    return false
  }

  const lettersLeftArray = new Array<string>()
  const guess = guesses[guesses.length - 1]
  const statuses = getGuessStatuses(guess)

  for (let i = 0; i < guess.length; i++) {
    if (statuses[i] === 'correct' || statuses[i] === 'present') {
      lettersLeftArray.push(guess[i])
    }
    if (statuses[i] === 'correct' && word[i] !== guess[i]) {
      return messages.wrongSpot(guess[i], i + 1)
    }
  }

  // check for the first unused letter, taking duplicate letters
  // into account - see issue #198
  let n
  for (const letter of word) {
    n = lettersLeftArray.indexOf(letter)
    if (n !== -1) {
      lettersLeftArray.splice(n, 1)
    }
  }

  if (lettersLeftArray.length > 0) {
    return messages.notContained(lettersLeftArray[0])
  }
  return false
}

export const unicodeSplit = (word: string) => {
  return new GraphemeSplitter().splitGraphemes(word)
}

export const unicodeLength = (word: string) => {
  return unicodeSplit(word).length
}

export const localeAwareLowerCase = (text: string) => {
  return import.meta.env.VITE_LOCALE_STRING
    ? text.toLocaleLowerCase(import.meta.env.VITE_LOCALE_STRING)
    : text.toLowerCase()
}

export const localeAwareUpperCase = (text: string) => {
  return import.meta.env.VITE_LOCALE_STRING
    ? text.toLocaleUpperCase(import.meta.env.VITE_LOCALE_STRING)
    : text.toUpperCase()
}

export const getWordOfDay = () => {
  // January 1, 2022 Game Epoch
  const epochMs = new Date('January 1, 2022 00:00:00').valueOf()
  const now = Date.now()
  const msInDay = 86400000
  const index = Math.floor((now - epochMs) / msInDay)
  const nextday = (index + 1) * msInDay + epochMs

  return {
    solution: localeAwareUpperCase(WORDS[index % WORDS.length]),
    solutionIndex: index,
    tomorrow: nextday,
  }
}

export const { solution, solutionIndex, tomorrow } = getWordOfDay()
