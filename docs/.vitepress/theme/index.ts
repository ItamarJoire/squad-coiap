import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import AvatarExemplo from './components/AvatarExemplo.vue'
import Conferencia from './components/Conferencia.vue'
import EditorModelo from './components/EditorModelo.vue'
import EmConstrucao from './components/EmConstrucao.vue'
import LinkFigma from './components/LinkFigma.vue'
import ResumoConferencia from './components/ResumoConferencia.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  // Resumo da conferência na lateral, logo abaixo de "Nesta página".
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'aside-outline-after': () => h(ResumoConferencia)
    }),
  enhanceApp({ app }) {
    // Componentes que podem ser usados direto no Markdown.
    app.component('AvatarExemplo', AvatarExemplo)
    app.component('Conferencia', Conferencia)
    app.component('EditorModelo', EditorModelo)
    app.component('LinkFigma', LinkFigma)
    // Layout das páginas em construção (ligado no transformPageData do config.ts).
    app.component('EmConstrucao', EmConstrucao)
  }
} satisfies Theme
