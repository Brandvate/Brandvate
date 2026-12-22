import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import CaseStudyDetail from './pages/CaseStudyDetail'
import Packages from './pages/Packages'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import RegionalLanding from './pages/RegionalLanding'
import { regions } from './data/regions'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<CaseStudyDetail />} />
        <Route path="packages" element={<Packages />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        {regions.map((region) => (
          <Route key={region.slug} path={region.slug} element={<RegionalLanding region={region} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
