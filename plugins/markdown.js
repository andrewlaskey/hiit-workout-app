import MarkdownIt from 'markdown-it'

const md = new MarkdownIt()

export default defineNuxtPlugin(() => ({
  provide: { md: (markdown) => md.render(markdown) },
}))
