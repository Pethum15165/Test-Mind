import { links } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div><span className="logo">MindWallet</span><p>Simple finance education for learners everywhere.</p></div>
          <div><strong>Navigate</strong><a href={links.home}>Home</a><a href={links.content}>Content</a><a href={links.learn}>Learn</a><a href={links.about}>About</a></div>
          <div><strong>Content</strong><a href={`${links.content}#tips`}>Finance tips</a><a href={links.stories}>Real-life stories</a></div>
          <div><strong>Learn</strong><a href={`${links.learn}#basics`}>Money basics</a><a href={`${links.learn}#words`}>Financial words</a><a href={`${links.learn}#tricks`}>Tricks &amp; strategies</a></div>
        </div>
        <p className="copy">© 2026 MindWallet. All rights reserved.</p>
      </div>
    </footer>
  )
}
