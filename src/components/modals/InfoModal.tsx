import { Cell } from '../grid/Cell'
import { BaseModal } from './BaseModal'

type Props = {
  isOpen: boolean
  handleClose: () => void
}

export const InfoModal = ({ isOpen, handleClose }: Props) => {
  return (
    <BaseModal
      title="How to play"
      isOpen={isOpen}
      handleClose={handleClose}
      wide
    >
      <div className="info-content">
        <section aria-labelledby="daily-challenge-heading">
          <h3 id="daily-challenge-heading" className="info-heading">
            The daily challenge
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Guess the five-letter English word in six tries. Each guess must be
            a valid word. Submit it with Enter, then use the tile colors to
            guide your next guess.
          </p>
        </section>

        <section aria-labelledby="color-clues-heading" className="info-section">
          <h3 id="color-clues-heading" className="info-heading">
            Reading the colors
          </h3>

          <figure className="info-example">
            <div
              className="info-example-row flex justify-center mb-1"
              role="img"
              aria-label="WEARY example: W is in the correct position"
            >
              <Cell
                isRevealing={true}
                isCompleted={true}
                value="W"
                status="correct"
              />
              <Cell value="E" />
              <Cell value="A" />
              <Cell value="R" />
              <Cell value="Y" />
            </div>
            <figcaption className="text-sm text-gray-500 dark:text-gray-300">
              The letter W is in the word and in the correct spot.
            </figcaption>
          </figure>

          <figure className="info-example">
            <div
              className="info-example-row flex justify-center mb-1"
              role="img"
              aria-label="PILOT example: L is in the word but in the wrong position"
            >
              <Cell value="P" />
              <Cell value="I" />
              <Cell
                isRevealing={true}
                isCompleted={true}
                value="L"
                status="present"
              />
              <Cell value="O" />
              <Cell value="T" />
            </div>
            <figcaption className="text-sm text-gray-500 dark:text-gray-300">
              The letter L is in the word but in the wrong spot.
            </figcaption>
          </figure>

          <figure className="info-example">
            <div
              className="info-example-row flex justify-center mb-1"
              role="img"
              aria-label="VAGUE example: U is not in the word"
            >
              <Cell value="V" />
              <Cell value="A" />
              <Cell value="G" />
              <Cell
                isRevealing={true}
                isCompleted={true}
                value="U"
                status="absent"
              />
              <Cell value="E" />
            </div>
            <figcaption className="text-sm text-gray-500 dark:text-gray-300">
              The letter U is not in the word in any spot.
            </figcaption>
          </figure>
        </section>

        <section
          className="info-section info-faq"
          aria-labelledby="faq-heading"
        >
          <h3 id="faq-heading" className="info-heading">
            Frequently asked questions
          </h3>
          <details>
            <summary>What do the tile colors mean?</summary>
            <p>
              Teal means a letter is in the correct spot, gold means it is in
              the word but in another spot, and gray means it is not in the
              word. In High Contrast Mode, correct and present letters use
              orange and cyan instead.
            </p>
          </details>
          <details>
            <summary>Can I play with a physical keyboard?</summary>
            <p>
              Yes. Type letters, press Backspace to delete, and press Enter to
              submit a guess.
            </p>
          </details>
          <details>
            <summary>How often is there a new puzzle?</summary>
            <p>
              A new puzzle is available every day. The Statistics dialog shows a
              countdown to the next word after a completed game.
            </p>
          </details>
          <details>
            <summary>Where are my progress and statistics saved?</summary>
            <p>
              Your current puzzle, settings, and statistics are stored in this
              browser&apos;s local storage. Clearing this site&apos;s browser
              data can reset them.
            </p>
          </details>
          <details>
            <summary>What does Hard Mode do?</summary>
            <p>
              Hard Mode requires later guesses to use the hints revealed by
              earlier guesses. You can enable it in Settings before your first
              guess.
            </p>
          </details>
        </section>

        <p className="info-source text-xs text-gray-500 dark:text-gray-300">
          Reactle is based on the open-source React Wordle project.{' '}
          <a
            href="https://github.com/cwackerfuss/react-wordle"
            className="underline font-bold"
            target="_blank"
            rel="noreferrer"
          >
            View the original source on GitHub
          </a>
          .
        </p>
      </div>
    </BaseModal>
  )
}
