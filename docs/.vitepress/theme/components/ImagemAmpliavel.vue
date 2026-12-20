<script setup lang="ts">
/*
 * Captura de tela com legenda que abre ampliada.
 * Clique (ou Enter/Espaço) na imagem abre um <dialog> nativo: Esc, o botão Fechar
 * ou um clique fora da imagem fecham, e o foco volta para a imagem. No celular, abre em
 * tela cheia, com a imagem maior que a tela para arrastar.
 */
import { ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  /** Caminho a partir de docs/public, ex.: /midias/design-system/sistema-interno.png */
  src: string
  /** Descrição da imagem para leitor de tela. */
  alt: string
  /** Legenda abaixo da imagem. */
  legenda?: string
}>()

const janela = ref<HTMLDialogElement>()

function abrir() {
  janela.value?.showModal()
}

function fechar() {
  janela.value?.close()
}

// Clique no fundo escuro (fora da imagem e do botão) fecha.
function aoClicar(evento: MouseEvent) {
  if (evento.target === janela.value) fechar()
}
</script>

<template>
  <figure class="captura">
    <button type="button" class="miniatura" :aria-label="`Ampliar imagem: ${props.alt}`" @click="abrir">
      <img :src="withBase(props.src)" :alt="props.alt" loading="lazy" />
      <span class="dica" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
        </svg>
        Ampliar
      </span>
    </button>
    <figcaption v-if="props.legenda">{{ props.legenda }}</figcaption>

    <dialog ref="janela" class="ampliada" :aria-label="props.legenda ?? props.alt" @click="aoClicar">
      <button type="button" class="fechar" @click="fechar">
        Fechar
        <span aria-hidden="true">✕</span>
      </button>
      <div class="area">
        <img :src="withBase(props.src)" :alt="props.alt" />
      </div>
      <p class="arraste">Arraste para ver a imagem toda.</p>
    </dialog>
  </figure>
</template>

<style scoped>
.captura {
  margin: 24px 0;
}

.miniatura {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  background: none;
  cursor: zoom-in;
}

.miniatura img {
  display: block;
  width: 100%;
  height: auto;
}

.miniatura:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

/* Selo "Ampliar": sempre visível no celular, realçado no hover e no foco. */
.dica {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
  opacity: 0.85;
  transition: opacity 0.2s;
}

.miniatura:hover .dica,
.miniatura:focus-visible .dica {
  opacity: 1;
}

figcaption {
  margin-top: 8px;
  font-size: var(--font-size-scale-down-01, 14px);
  color: var(--vp-c-text-2);
  text-align: center;
}

/* O reset do tema zera a margem do <dialog>: sem margin auto, ele cola no canto. */
.ampliada {
  inset: 0;
  margin: auto;
  max-width: 96vw;
  max-height: 96vh;
  padding: 0;
  border: none;
  background: transparent;
  overflow: visible;
}

.ampliada::backdrop {
  background: rgba(0, 0, 0, 0.85);
}

.ampliada img {
  display: block;
  max-width: 96vw;
  max-height: calc(96vh - 56px);
  width: auto;
  height: auto;
  border-radius: 8px;
}

.fechar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px auto;
  height: 40px;
  padding: 0 20px;
  border-radius: 999px;
  background: #fff;
  color: #1351b4;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.fechar:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.arraste {
  display: none;
}

/* No celular, a tela cheia com a imagem maior que a tela: arrasta para ver os detalhes. */
@media (max-width: 767px) {
  .ampliada[open] {
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 12px;
    background: #000;
  }

  .area {
    flex: 1;
    overflow: auto;
    border-radius: 8px;
  }

  .ampliada img {
    width: 1080px;
    max-width: none;
    max-height: none;
    border-radius: 0;
  }

  .arraste {
    display: block;
    margin: 8px 0 0;
    color: #fff;
    font-size: 14px;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dica {
    transition: none;
  }
}
</style>
