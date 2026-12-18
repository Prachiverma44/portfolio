import Eyebrow from '../ui/Eyebrow/Eyebrow'
import { BarsMock, ChatMock } from './Mocks'
import styles from './Project.module.css'

/** Maps data.mock.type to the component that draws it. */
const MOCKS = { chat: ChatMock, bars: BarsMock }

export default function Project({ project, reverse = false }) {
  const { category, titleBefore, accent, titleAfter, description, tags, mock } = project
  const { type, ...mockProps } = mock
  const Mock = MOCKS[type]

  return (
    <article className={`${styles.project} ${reverse ? styles.reverse : ''}`}>
      <div className={styles.text}>
        <Eyebrow>{category}</Eyebrow>
        <h3 className={styles.title}>
          {titleBefore}
          <em>{accent}</em>
          {titleAfter}
        </h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      <Mock {...mockProps} />
    </article>
  )
}