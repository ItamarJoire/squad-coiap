<script setup lang="ts">
import { withBase } from 'vitepress'

/*
 * Mostra um avatar exportado do Figma (docs/public/midias/repositorio) com a legenda embaixo.
 * As imagens são cópias de exibição: o modelo oficial e editável é o do Figma.
 */
defineProps<{
  /** Caminho a partir de docs/public, ex.: /midias/repositorio/avatar-sgc.png */
  src: string
  /** Nome do sistema, mostrado embaixo da imagem. */
  legenda: string
  /** Sigla, usada no texto alternativo. */
  sigla: string
}>()
</script>

<template>
  <figure class="avatar-exemplo">
    <img :src="withBase(src)" :alt="`Avatar ${sigla}`" width="136" height="136" loading="lazy" />
    <figcaption>{{ legenda }}</figcaption>
  </figure>
</template>

<style scoped>
.avatar-exemplo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin: 0;
}

img {
  display: block;
  width: 136px;
  height: 136px;
}

figcaption {
  max-width: 136px;
  text-align: center;
  font-size: var(--font-size-scale-down-01);
  line-height: var(--font-line-height-low);
  color: var(--text-muted);
}
</style>
