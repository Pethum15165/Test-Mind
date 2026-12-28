import Layout from '../components/Layout.jsx'
import Library from '../components/Library.jsx'
import { sections } from '../articles.js'

export default function Learn() {
  return (
    <Layout page="learn">
      <Library
        sections={[sections.basics, sections.words, sections.tricks]}
        eyebrow="Learn hub"
        title="Build real financial knowledge"
        text="Money basics, financial words and money strategies, all explained simply for everyday people."
      />
    </Layout>
  )
}
