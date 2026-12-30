import { Cell } from '../grid/Cell'
import { BaseModal } from './BaseModal'
import { useLocale } from '../../context/LocaleContext'

type Props = {
  isOpen: boolean
  handleClose: () => void
}

export const InfoModal = ({ isOpen, handleClose }: Props) => {
  const { messages } = useLocale()

  return (
    <BaseModal
      title={messages.howToPlay}
      isOpen={isOpen}
      handleClose={handleClose}
      wide
    >
      <div className="info-content">
        <section aria-labelledby="daily-challenge-heading">
          <h3 id="daily-challenge-heading" className="info-heading">
            {messages.dailyChallenge}
          </h3>
          <p className="info-copy">{messages.intro}</p>
        </section>

        <section aria-labelledby="color-clues-heading" className="info-section">
          <h3 id="color-clues-heading" className="info-heading">
            {messages.readingColors}
          </h3>

          <figure className="info-example">
            <div
              className="info-example-row"
              role="img"
              aria-label={messages.exampleCorrectLabel}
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
            <figcaption className="info-copy">
              {messages.exampleCorrectText}
            </figcaption>
          </figure>

          <figure className="info-example">
            <div
              className="info-example-row"
              role="img"
              aria-label={messages.examplePresentLabel}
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
            <figcaption className="info-copy">
              {messages.examplePresentText}
            </figcaption>
          </figure>

          <figure className="info-example">
            <div
              className="info-example-row"
              role="img"
              aria-label={messages.exampleAbsentLabel}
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
            <figcaption className="info-copy">
              {messages.exampleAbsentText}
            </figcaption>
          </figure>
        </section>

        <section
          className="info-section info-faq"
          aria-labelledby="faq-heading"
        >
          <h3 id="faq-heading" className="info-heading">
            {messages.faqHeading}
          </h3>
          {messages.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <p className="info-source">
          {messages.infoSource}{' '}
          <a
            href="https://github.com/cwackerfuss/react-wordle"
            className="underline font-bold"
            target="_blank"
            rel="noreferrer"
          >
            {messages.viewSource}
          </a>
          .
        </p>
      </div>
    </BaseModal>
  )
}
