import Hero from '../components/Hero.jsx'
import Topics from '../components/Topics.jsx'
import Latest from '../components/Latest.jsx'
import Story from '../components/Story.jsx'
import AppPromo from '../components/AppPromo.jsx'
import CallToAction from '../components/CallToAction.jsx'
import Layout from '../components/Layout.jsx'

export default function Home() {
  return (
    <Layout page="home">
      <Hero />
      <Topics />
      <Latest />
      <Story />
      <AppPromo />
      <CallToAction />
    </Layout>
  )
}
