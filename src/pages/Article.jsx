import Layout from '../components/Layout.jsx'
import '../article.css'

// `html` is the article's own markup from src/content/, written by the site owner.
export default function Article({ html }) {
  return (
    <Layout>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </Layout>
  )
}
