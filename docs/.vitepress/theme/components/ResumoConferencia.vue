<script setup lang="ts">
/*
 * Resumo da conferência na lateral, abaixo de "Nesta página".
 * Só aparece em páginas com <Conferencia>. Acompanha o scroll junto com a lateral.
 */
import { computed } from 'vue'
import { conferencia } from '../conferencia'

const completo = computed(() => conferencia.total > 0 && conferencia.marcados === conferencia.total)
const percentual = computed(() => (conferencia.total ? (conferencia.marcados / conferencia.total) * 100 : 0))
</script>

<template>
  <a
    v-if="conferencia.total"
    class="resumo"
    :class="{ completo }"
    :href="conferencia.ancora ? `#${conferencia.ancora}` : undefined"
  >
    <span class="linha">
      <span class="titulo">Conferência</span>
      <span class="contagem">
        {{ completo ? 'Concluída' : `${conferencia.marcados} de ${conferencia.total}` }}
      </span>
    </span>
    <span class="barra" aria-hidden="true">
      <span class="preenchido" :style="{ width: `${percentual}%` }" />
    </span>
  </a>
</template>

<style scoped>
.resumo {
  display: block;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.resumo:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
  border-radius: 2px;
}

.linha {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.titulo {
  font-size: 14px;
  font-weight: var(--font-weight-semi-bold);
  line-height: 32px;
  transition: color var(--transition-fast);
}

.resumo:hover .titulo {
  color: var(--vp-c-brand-1);
}

.contagem {
  font-size: 13px;
  color: var(--vp-c-text-2);
  transition: color var(--transition-fast);
}

.barra {
  display: block;
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--vp-c-divider);
}

.preenchido {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--vp-c-brand-1);
  transition:
    width var(--transition-fast),
    background-color var(--transition-fast);
}

.completo .contagem,
.completo .titulo {
  color: var(--green-cool-vivid-50-main);
}

.completo .preenchido {
  background: var(--green-cool-vivid-50-main);
}

.dark .completo .contagem,
.dark .completo .titulo {
  color: var(--green-cool-vivid-30);
}

.dark .completo .preenchido {
  background: var(--green-cool-vivid-30);
}
</style>
