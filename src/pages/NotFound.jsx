import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({
    title: 'Page Not Found | Sri Vijaya Durga Travels',
    description: 'The page you were looking for could not be found. Explore signature routes, our buses or contact Sri Vijaya Durga Travels.',
    path: '/404',
  })

  return (
    <PageHero
      eyebrow="404 · Page not found"
      title="This road does not lead anywhere — yet."
      intro="The page you were looking for may have moved. Let us guide you back to the right stop."
      image="/images/destinations/kashi-vishwanath.webp"
      imageAlt=""
    >
      <Link to="/" className="btn-gold btn-lg">
        Return home
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <Link to="/routes" className="btn-outline-light btn-lg">
        Explore signature routes
      </Link>
      <Link to="/contact" className="btn-outline-light btn-lg">
        Contact us
      </Link>
    </PageHero>
  )
}
