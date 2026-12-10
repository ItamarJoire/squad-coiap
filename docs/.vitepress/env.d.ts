/// <reference types="vite/client" />

// Permite importar componentes .vue em arquivos .ts (ex.: theme/index.ts).
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
