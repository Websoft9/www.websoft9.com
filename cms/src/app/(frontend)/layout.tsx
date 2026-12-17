import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Websoft9 CMS',
  title: 'Websoft9 CMS',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
