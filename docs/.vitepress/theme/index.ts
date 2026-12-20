import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import AvatarExemplo from './components/AvatarExemplo.vue'
import EditorModelo from './components/EditorModelo.vue'
import EmConstrucao from './components/EmConstrucao.vue'
import LinkFigma from './components/LinkFigma.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Componentes que podem ser usados direto no Markdown.
    app.component('AvatarExemplo', AvatarExemplo)
    app.component('EditorModelo', EditorModelo)
    app.component('LinkFigma', LinkFigma)
    // Layout das páginas em construção (ligado no transformPageData do config.ts).
    app.component('EmConstrucao', EmConstrucao)
  }
} satisfies Theme
