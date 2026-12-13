import usePageTitle from '../hooks/usePageTitle'
import ProjectsSection from '../sections/ProjectsSection'

export default function Projects() {
  usePageTitle('Projects')

  return <ProjectsSection />
}
