import Link from 'next/link'
import React from 'react'
import './styles.css'

export default function HomePage() {
  return (
    <div className="home">
      <div className="content">
        <h1>Websoft9 CMS</h1>
        <p>Content backend powered by Payload.</p>
        <div className="links">
          <Link className="admin" href="/admin">
            Go to admin panel
          </Link>
        </div>
      </div>
    </div>
  )
}
