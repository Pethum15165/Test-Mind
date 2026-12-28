import mount from '../mount.jsx'
import Article from '../pages/Article.jsx'

const articles = import.meta.glob('../content/*.html', { query: '?raw', import: 'default' })
const slug = document.getElementById('root').dataset.article

articles[`../content/${slug}.html`]().then((html) => mount(() => <Article html={html} />))
