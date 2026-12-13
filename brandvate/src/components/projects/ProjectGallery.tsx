import usePageTitle from '../hooks/usePageTitle'
import ProjectGallery from '../components/projects/ProjectGallery'
import ProjectsSection from '../sections/ProjectsSection'

export default function Projects() {
  usePageTitle('Projects')

  return (
    <>
      <ProjectGallery />
      <ProjectsSection />
    </>
  )
}
