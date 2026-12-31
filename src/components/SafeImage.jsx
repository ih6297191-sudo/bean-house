import { useEffect, useState } from 'react'

const fallbackImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#dcc9b3"/><path d="M0 430h800v170H0z" fill="#241711"/><circle cx="400" cy="295" r="115" fill="#f7f1e8"/><circle cx="400" cy="295" r="82" fill="#6b7651"/><path d="M345 300c28-52 82-52 110 0-28 52-82 52-110 0z" fill="#dcc9b3"/></svg>')}`

export default function SafeImage({ src, alt = '', ...props }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  return <img {...props} src={failed ? fallbackImage : src} alt={alt} onError={() => setFailed(true)} />
}
