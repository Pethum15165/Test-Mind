export const articleUrl = (slug) => `/${slug}.html`

export const links = {
  home: '/',
  content: '/content.html',
  stories: '/content.html#stories',
  learn: '/learn.html',
  about: '/about.html',
  app: '/mind-wallet-web.html',
  signin: '/signin.html',
}

export const topics = [
  { icon: 'cap', tint: 1, title: 'Money basics', text: 'Inflation, interest rates, budgets, and profit and loss, explained simply.', count: '12 lessons', href: `${links.learn}#basics` },
  { icon: 'bulb', tint: 2, title: 'Finance tips', text: 'Quick actions you can use today.', count: '11 reads', href: `${links.content}#tips` },
  { icon: 'book', tint: 3, title: 'Real-life stories', text: 'Honest mistakes, turning points and lessons.', count: '6 stories', href: links.stories },
  { icon: 'words', tint: 4, title: 'Financial words', text: 'The language of money, one word at a time.', count: '6 words', href: `${links.learn}#words` },
  { icon: 'target', tint: 5, title: 'Strategies', text: 'Tested playbooks for every income level.', count: '6 guides', href: `${links.learn}#tricks` },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'tips', label: 'Tips' },
  { id: 'stories', label: 'Stories' },
  { id: 'learn', label: 'Learn' },
]

export const posts = [
  { category: 'tips', art: 'SavingsJar', tint: 2, tag: 'Tips', title: '5 simple ways to save money every day', text: 'Small daily habits add up over a year.', meta: '4 min read · All levels', href: articleUrl('article-finance-tips') },
  { category: 'stories', art: 'FlyingMoney', tint: 3, tag: 'Story', title: 'He earned well, but still went broke', text: 'The quiet mistake many make each time their salary rises.', meta: '5 min read · All levels', href: articleUrl('article-story') },
  { category: 'learn', art: 'Inflation', tint: 1, tag: 'Money basics', title: "What is inflation? A beginner's guide", text: 'Why the same money buys less over time.', meta: '5 min read · Beginner', href: articleUrl('article-concept') },
  { category: 'learn', art: 'Assets', tint: 4, tag: 'Words', title: 'What are assets?', text: 'One word that can change how you see money.', meta: '4 min read · Beginner', href: articleUrl('article-words') },
  { category: 'learn', art: 'ProfitLoss', tint: 6, tag: 'Money basics', title: 'What is profit and loss?', text: 'A basic idea in business and in your own life.', meta: '5 min read · Beginner', href: articleUrl('article-accounting') },
  { category: 'tips', art: 'Growth', tint: 5, tag: 'Strategy', title: 'How to save money even with a low income', text: 'A three-step system built for tight budgets.', meta: '6 min read · All levels', href: articleUrl('article-tricks') },
]
