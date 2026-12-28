import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Puts each article's text into its HTML file, so search engines can read it without JavaScript.
const articleText = () => ({
  name: 'article-text',
  transformIndexHtml: (html) =>
    html.replace(/<div id="root" data-article="([\w-]+)"><\/div>/, (_, slug) => {
      const text = readFileSync(`src/content/${slug}.html`, 'utf8')
      return `<div id="root" data-article="${slug}">${text}</div>`
    }),
})

export default defineConfig({
  plugins: [react(), articleText()],
  build: {
    rolldownOptions: {
      input: readdirSync('.').filter((file) => file.endsWith('.html')),
    },
  },
})
