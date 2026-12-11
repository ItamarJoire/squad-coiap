<script setup lang="ts">
/*
 * Lista de conferência marcável. Envolva uma lista Markdown comum:
 *
 *   <Conferencia>
 *
 *   - Item 1
 *   - Item 2
 *
 *   </Conferencia>
 *
 * Cada item vira um checkbox com rótulo. Marcado, o texto fica riscado e verde.
 * Nada é salvo: ao sair da página, a lista volta desmarcada.
 */
import { onMounted, onUnmounted, ref, useId } from 'vue'
import { conferencia } from '../conferencia'

const raiz = ref<HTMLElement>()
const prefixo = useId()

// O que esta lista somou ao resumo da lateral, para tirar ao desmontar.
let total = 0
let marcados = 0

function aoMarcar(evento: Event) {
  const alvo = evento.target as HTMLInputElement
  if (!alvo.classList.contains('conferencia-caixa')) return
  const delta = alvo.checked ? 1 : -1
  marcados += delta
  conferencia.marcados += delta
}

// Título da seção logo antes da lista, para o link do resumo.
function acharAncora(elemento: Element) {
  let anterior = elemento.previousElementSibling
  while (anterior && !/^H[2-6]$/.test(anterior.tagName)) anterior = anterior.previousElementSibling
  return anterior?.id ?? ''
}

onUnmounted(() => {
  conferencia.total -= total
  conferencia.marcados -= marcados
})

onMounted(() => {
  if (!raiz.value) return
  raiz.value.addEventListener('change', aoMarcar)
  conferencia.ancora = acharAncora(raiz.value)

  const itens = raiz.value.querySelectorAll<HTMLLIElement>(':scope > ul > li')
  total = itens.length
  conferencia.total += total
  itens.forEach((item, indice) => {
    const id = `${prefixo}-${indice}`

    const caixa = document.createElement('input')
    caixa.type = 'checkbox'
    caixa.id = id
    caixa.className = 'conferencia-caixa'

    const rotulo = document.createElement('label')
    rotulo.htmlFor = id
    rotulo.className = 'conferencia-texto'
    while (item.firstChild) rotulo.appendChild(item.firstChild)

    item.className = 'conferencia-item'
    item.append(caixa, rotulo)
  })
})
</script>

<template>
  <div ref="raiz" class="conferencia">
    <slot />
  </div>
</template>

<style scoped>
.conferencia :deep(ul) {
  padding-left: 0;
  list-style: none;
}

.conferencia :deep(.conferencia-item) {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 8px 0;
}

.conferencia :deep(.conferencia-caixa) {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 4px;
  accent-color: var(--green-cool-vivid-50-main);
  cursor: pointer;
}

.conferencia :deep(.conferencia-caixa:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.conferencia :deep(.conferencia-texto) {
  cursor: pointer;
  text-decoration: line-through transparent;
  transition:
    color var(--transition-fast),
    text-decoration-color var(--transition-fast);
}

.conferencia :deep(.conferencia-caixa:checked + .conferencia-texto) {
  color: var(--green-cool-vivid-50-main);
  text-decoration-color: currentColor;
}

.dark .conferencia :deep(.conferencia-caixa) {
  accent-color: var(--green-cool-vivid-30);
}

.dark .conferencia :deep(.conferencia-caixa:checked + .conferencia-texto) {
  color: var(--green-cool-vivid-30);
}
</style>
