import Layout from '../components/Layout.jsx'
import Library from '../components/Library.jsx'
import { sections } from '../articles.js'

export default function Content() {
  return (
    <Layout page="content">
      <Library
        sections={[sections.tips, sections.stories]}
        eyebrow="Content hub"
        title="Finance tips & real stories"
        text="Practical financial tips you can use today, and real-life stories that make money lessons unforgettable."
      />
    </Layout>
  )
}
