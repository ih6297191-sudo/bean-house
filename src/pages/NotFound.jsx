import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page-main not-found-page">
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page has wandered off.</h1>
      <p>The address may be outdated, but there’s always a good cup waiting back at the House.</p>
      <div><Link className="button primary" to="/">Return home</Link><Link className="button outline" to="/menu">Explore the menu</Link></div>
    </main>
  )
}
