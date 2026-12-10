import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import AvatarExemplo from './components/AvatarExemplo.vue'
import LinkFigma from './components/LinkFigma.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Componentes que podem ser usados direto no Markdown.
    app.component('AvatarExemplo', AvatarExemplo)
    app.component('LinkFigma', LinkFigma)
  }
} satisfies Theme
