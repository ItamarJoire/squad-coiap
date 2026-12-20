/// <reference types="vite/client" />

// Permite importar componentes .vue em arquivos .ts (ex.: theme/index.ts).
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// O config.ts roda no Node e lê BASE_PATH do ambiente. Basta este trecho do tipo do
// process, sem instalar @types/node.
declare const process: { env: Record<string, string | undefined> }
