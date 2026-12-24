import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="linen grid min-h-[70vh] place-items-center px-5 py-24 text-center">
      <div>
        <p className="font-script text-5xl text-gold">Oh dear</p>
        <h1 className="mt-4 text-5xl sm:text-7xl">This page <em className="text-wine">came unstitched</em></h1>
        <Link to="/" className="btn btn-dark mt-10">Back to the studio</Link>
      </div>
    </section>
  )
}
