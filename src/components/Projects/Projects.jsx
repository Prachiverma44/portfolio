import { PROJECTS, PROJECTS_SECTION } from '../../data/site'
import Eyebrow from '../ui/Eyebrow/Eyebrow'
import Reveal from '../ui/Reveal/Reveal'
import Project from './Project'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <Reveal as="section" id="work" className={styles.projects} aria-label="Selected projects">
      <Eyebrow>{PROJECTS_SECTION.eyebrow}</Eyebrow>
      {PROJECTS.map((project, i) => (
        <Project key={project.id} project={project} reverse={i % 2 === 1} />
      ))}
    </Reveal>
  )
}