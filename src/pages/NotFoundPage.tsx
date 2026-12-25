import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export function NotFoundPage() {
  usePageTitle('Η σελίδα δεν βρέθηκε')
  return (
    <section className="band empty">
      <h1>Η σελίδα δεν βρέθηκε</h1>
      <Link className="button" to="/">Στην αρχική</Link>
    </section>
  )
}
