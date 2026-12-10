<script setup lang="ts">
import { links } from '../../links'

defineProps<{
  /** Texto do botão. */
  texto?: string
}>()
</script>

<template>
  <p v-if="links.figmaMidias" class="link-figma">
    <a class="botao" :href="links.figmaMidias" target="_blank" rel="noreferrer">
      {{ texto ?? 'Abrir modelos no Figma' }}
      <span class="externo" aria-hidden="true">↗</span>
      <span class="so-leitor">(abre em nova aba)</span>
    </a>
  </p>
  <div v-else class="custom-block warning">
    <p class="custom-block-title">Link do Figma pendente</p>
    <p>
      O arquivo de mídias ainda não foi ligado a esta página. Preencha <code>figmaMidias</code> em
      <code>docs/.vitepress/links.ts</code>.
    </p>
  </div>
</template>

<style scoped>
.link-figma {
  margin: 24px 0;
}

/* Botão primário do DS: pílula azul */
.botao {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 24px;
  border-radius: 999px;
  background: var(--blue-warm-vivid-70-main);
  color: var(--white);
  font-size: var(--font-size-scale-up-01);
  font-weight: var(--font-weight-semi-bold);
  text-decoration: none;
  transition: background var(--transition-fast);
}

.botao:hover {
  background: var(--blue-warm-vivid-80);
  color: var(--white);
}

.botao:focus-visible {
  outline: 2px solid var(--blue-warm-vivid-70-main);
  outline-offset: 2px;
}

.externo {
  font-size: var(--font-size-scale-base);
}

.so-leitor {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>
