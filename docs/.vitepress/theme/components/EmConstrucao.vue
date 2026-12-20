<script setup lang="ts">
import { useData, withBase } from 'vitepress'

// Aparece no lugar do conteúdo das páginas listadas em pastasEmConstrucao (config.ts).
const { page } = useData()
</script>

<template>
  <div class="em-construcao">
    <div class="conteudo">
      <span class="selo-em-construcao">Em construção</span>
      <h1>{{ page.title }}</h1>
      <p class="texto">
        Esta parte ainda está sendo escrita e pode mudar. Ela fica no menu para você saber o que vem
        por aí, mas só abre quando estiver pronta.
      </p>
      <p class="texto">Por enquanto, o foco é preencher o repositório e seguir o fluxo de branches.</p>
      <a class="botao" :href="withBase('/git/branches')">Ir para Branches</a>
    </div>
  </div>
</template>

<style scoped>
/* Mesmos espaçamentos da página de documentação do tema */
.em-construcao {
  padding: 32px 24px 96px;
}

@media (min-width: 768px) {
  .em-construcao {
    padding: 48px 32px 128px;
  }
}

@media (min-width: 960px) {
  .em-construcao {
    padding: 48px 64px 128px;
  }
}

.conteudo {
  max-width: 688px;
  margin: 0 auto;
}

h1 {
  margin: 16px 0 24px;
  font-size: 32px;
  font-weight: var(--font-weight-semi-bold);
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.texto {
  margin: 0 0 16px;
  font-size: var(--font-size-scale-up-01);
  line-height: var(--font-line-height-medium);
  color: var(--vp-c-text-2);
}

/* Botão secundário do DS: pílula contornada */
.botao {
  display: inline-flex;
  align-items: center;
  height: 40px;
  margin-top: 16px;
  padding: 0 24px;
  border: 1px solid var(--vp-button-alt-border);
  border-radius: 999px;
  color: var(--vp-button-alt-text);
  font-weight: var(--font-weight-semi-bold);
  text-decoration: none;
  transition: background var(--transition-fast);
}

.botao:hover {
  background: var(--vp-button-alt-hover-bg);
}

.botao:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
</style>
