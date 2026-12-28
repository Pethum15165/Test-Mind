import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout({ page, children }) {
  // The page is drawn after it loads, so jump to any #section once it exists.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const id = ['concept', 'accounting'].includes(hash) ? 'basics' : hash
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    // "user" turns off movement for visitors who ask their device to reduce motion
    <MotionConfig reducedMotion="user">
      <Header page={page} />
      <main id="top">{children}</main>
      <Footer />
    </MotionConfig>
  )
}
