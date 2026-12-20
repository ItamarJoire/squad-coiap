<script setup lang="ts">
/*
 * Modelo de README ou de Wiki com três abas: o modelo original, um editor e a
 * pré-visualização. A pessoa edita, confere e copia (ou baixa) o Markdown pronto.
 *
 *   <EditorModelo modelo="readme-front" arquivo="README.md" />
 *
 * Os modelos ficam em docs/.vitepress/theme/modelos/<modelo>.md. O script da
 * página da gestão tem uma cópia deles: ao mudar um modelo, atualize o script.
 *
 * O texto editado fica salvo só neste navegador (localStorage), para não se
 * perder ao trocar de página. "Restaurar o modelo" apaga a edição.
 *
 * Blocos mermaid viram diagrama na pré-visualização, como o GitLab desenha.
 * O Mermaid só é carregado quando a pré-visualização tem diagrama.
 */
import MarkdownIt from 'markdown-it'
import { useData } from 'vitepress'
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'

const props = defineProps<{
  /** Nome do arquivo em theme/modelos, sem o .md. */
  modelo: string
  /** Nome sugerido ao baixar. */
  arquivo?: string
}>()

const modelos = import.meta.glob<string>('../modelos/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

const original = modelos[`../modelos/${props.modelo}.md`] ?? ''
const chave = `squad-coiap:modelo:${props.modelo}`
const texto = ref(original)
const editado = computed(() => texto.value !== original)
const aviso = ref('')

// Sem HTML solto: o texto de < > aparece como está, igual ao modelo.
const md = new MarkdownIt({ html: false, linkify: true })
const fence = md.renderer.rules.fence!
md.renderer.rules.fence = (tokens, idx, options, env, self) => {
  const html = fence(tokens, idx, options, env, self)
  if (tokens[idx].info.trim() !== 'mermaid') return html
  // O código fica à mostra até o diagrama ser desenhado (e se o desenho falhar).
  return `<div class="diagrama" data-mermaid="${md.utils.escapeHtml(tokens[idx].content)}">${html}</div>`
}
const previa = computed(() => md.render(texto.value))

const { isDark } = useData()
const painelPrevia = ref<HTMLElement>()
let rodada = 0

async function desenharDiagramas() {
  const blocos = [...(painelPrevia.value?.querySelectorAll<HTMLElement>('.diagrama[data-mermaid]') ?? [])]
  if (!blocos.length) return
  // Uma edição ou troca de tema no meio do desenho cancela a rodada anterior.
  const atual = ++rodada
  const { default: mermaid } = await import('mermaid')
  for (const [indice, bloco] of blocos.entries()) {
    try {
      const { svg } = await mermaid.render(`${prefixo}-diagrama-${indice}`, bloco.dataset.mermaid ?? '', {
        config: { theme: isDark.value ? 'dark' : 'default' }
      })
      if (atual !== rodada) return
      bloco.innerHTML = svg
    } catch {
      if (atual !== rodada) return
      if (!bloco.querySelector('.erro-diagrama')) {
        bloco.insertAdjacentHTML(
          'afterbegin',
          '<p class="erro-diagrama">Não consegui desenhar este diagrama. Confira o código abaixo.</p>'
        )
      }
    }
  }
}

onMounted(() => {
  const salvo = localStorage.getItem(chave)
  if (salvo !== null) texto.value = salvo
})

watch(texto, (valor) => {
  if (valor === original) localStorage.removeItem(chave)
  else localStorage.setItem(chave, valor)
})

// Abas no padrão WAI-ARIA: setas trocam de aba, Tab entra no painel.
const abas = [
  { id: 'modelo', rotulo: 'Modelo' },
  { id: 'editar', rotulo: 'Editar' },
  { id: 'previa', rotulo: 'Pré-visualização' }
] as const
type Aba = (typeof abas)[number]['id']

const prefixo = useId()
const ativa = ref<Aba>('editar')
const botoesAba = ref<HTMLButtonElement[]>([])

// Desenha quando a pré-visualização aparece, quando o texto muda e quando o tema troca.
function desenharSeVisivel() {
  if (ativa.value === 'previa') nextTick(desenharDiagramas)
}
watch([previa, ativa, isDark], desenharSeVisivel)
onMounted(desenharSeVisivel)

function aoTeclar(evento: KeyboardEvent, indice: number) {
  const destinos: Record<string, number> = {
    ArrowRight: (indice + 1) % abas.length,
    ArrowLeft: (indice - 1 + abas.length) % abas.length,
    Home: 0,
    End: abas.length - 1
  }
  const destino = destinos[evento.key]
  if (destino === undefined) return
  evento.preventDefault()
  ativa.value = abas[destino].id
  nextTick(() => botoesAba.value[destino]?.focus())
}

function avisar(mensagem: string) {
  aviso.value = ''
  nextTick(() => (aviso.value = mensagem))
}

async function copiar() {
  try {
    await navigator.clipboard.writeText(texto.value)
    avisar('Markdown copiado. Cole no arquivo do projeto.')
  } catch {
    avisar('Não consegui copiar. Abra a aba Editar, selecione o texto e copie com Ctrl+C.')
  }
}

function baixar() {
  const url = URL.createObjectURL(new Blob([texto.value], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = props.arquivo ?? `${props.modelo}.md`
  link.click()
  URL.revokeObjectURL(url)
  avisar(`Arquivo ${link.download} baixado.`)
}

function restaurar() {
  if (!confirm('Apagar a sua edição e voltar ao modelo original?')) return
  texto.value = original
  avisar('Modelo original restaurado.')
}
</script>

<template>
  <div class="editor-modelo">
    <div class="barra">
      <div class="abas" role="tablist" :aria-label="`Modelo ${arquivo ?? modelo}`">
        <button
          v-for="(aba, indice) in abas"
          :id="`${prefixo}-aba-${aba.id}`"
          :key="aba.id"
          ref="botoesAba"
          type="button"
          role="tab"
          class="aba"
          :aria-selected="ativa === aba.id"
          :aria-controls="`${prefixo}-painel-${aba.id}`"
          :tabindex="ativa === aba.id ? 0 : -1"
          @click="ativa = aba.id"
          @keydown="aoTeclar($event, indice)"
        >
          {{ aba.rotulo }}
        </button>
      </div>

      <div class="acoes">
        <button type="button" class="acao principal" @click="copiar">Copiar</button>
        <button type="button" class="acao" @click="baixar">Baixar</button>
        <button v-if="editado" type="button" class="acao" @click="restaurar">Restaurar o modelo</button>
      </div>
    </div>

    <div
      v-show="ativa === 'modelo'"
      :id="`${prefixo}-painel-modelo`"
      role="tabpanel"
      class="painel"
      :aria-labelledby="`${prefixo}-aba-modelo`"
      tabindex="0"
    >
      <pre class="codigo"><code>{{ original }}</code></pre>
    </div>

    <div
      v-show="ativa === 'editar'"
      :id="`${prefixo}-painel-editar`"
      role="tabpanel"
      class="painel"
      :aria-labelledby="`${prefixo}-aba-editar`"
    >
      <label :for="`${prefixo}-texto`" class="rotulo">
        Markdown do modelo. Edite aqui e copie quando terminar.
      </label>
      <textarea
        :id="`${prefixo}-texto`"
        v-model="texto"
        class="codigo campo"
        spellcheck="false"
        rows="24"
      />
      <p class="dica">
        {{ editado ? 'Editado. A edição fica salva só neste navegador.' : 'Ainda igual ao modelo.' }}
      </p>
    </div>

    <div
      v-show="ativa === 'previa'"
      ref="painelPrevia"
      :id="`${prefixo}-painel-previa`"
      role="tabpanel"
      class="painel previa"
      :aria-labelledby="`${prefixo}-aba-previa`"
      tabindex="0"
      v-html="previa"
    />

    <p class="status" role="status" aria-live="polite">{{ aviso }}</p>
  </div>
</template>

<style scoped>
.editor-modelo {
  margin: 16px 0 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
}

.barra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.abas {
  display: flex;
}

.aba {
  padding: 12px;
  border-bottom: 2px solid transparent;
  color: var(--vp-c-text-2);
  font-size: var(--font-size-scale-down-01);
  font-weight: var(--font-weight-semi-bold);
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast);
}

.aba:hover {
  color: var(--vp-c-text-1);
}

.aba[aria-selected='true'] {
  border-bottom-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.acoes {
  display: flex;
  gap: 8px;
  padding: 8px 0;
}

/* Botões do DS: pílula; o principal é azul cheio */
.acao {
  height: 32px;
  padding: 0 16px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  font-size: var(--font-size-scale-down-01);
  font-weight: var(--font-weight-semi-bold);
  transition: background var(--transition-fast);
}

.acao:hover {
  background: var(--vp-c-brand-soft);
}

.acao.principal {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}

.acao.principal:hover {
  background: var(--vp-c-brand-2);
}

.aba:focus-visible,
.acao:focus-visible,
.painel:focus-visible,
.campo:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}

.painel {
  max-height: 560px;
  overflow: auto;
}

.codigo {
  margin: 0;
  padding: 16px;
  background: var(--vp-code-block-bg);
  color: var(--vp-code-color);
  font-family: var(--vp-font-family-mono);
  font-size: var(--font-size-scale-down-01);
  line-height: var(--font-line-height-medium);
  white-space: pre-wrap;
  word-break: break-word;
}

.rotulo {
  display: block;
  padding: 12px 16px 8px;
  color: var(--vp-c-text-2);
  font-size: var(--font-size-scale-down-01);
}

.campo {
  display: block;
  width: 100%;
  min-height: 320px;
  border: 0;
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  resize: vertical;
}

.dica {
  margin: 0;
  padding: 8px 16px;
  color: var(--vp-c-text-2);
  font-size: var(--font-size-scale-down-01);
}

.previa {
  padding: 0 24px 16px;
}

/* Títulos menores que os da página, para a prévia não competir com ela. */
.previa :deep(h1) {
  margin: 24px 0 16px;
  font-size: var(--font-size-scale-up-03);
}

.previa :deep(h2) {
  margin: 32px 0 12px;
  padding-top: 16px;
  font-size: var(--font-size-scale-up-02);
}

.previa :deep(h3),
.previa :deep(h4) {
  margin: 24px 0 8px;
  font-size: var(--font-size-scale-up-01);
}

.previa :deep(.diagrama) {
  margin: 16px 0;
  overflow-x: auto;
  text-align: center;
}

.previa :deep(.diagrama svg) {
  max-width: 100%;
  height: auto;
}

.previa :deep(.erro-diagrama) {
  margin-bottom: 4px;
  color: var(--vp-c-danger-1);
  font-size: var(--font-size-scale-down-01);
  text-align: left;
}

.previa :deep(pre) {
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--vp-code-block-bg);
  overflow-x: auto;
}

.status {
  margin: 0;
  padding: 0 16px;
  color: var(--vp-c-text-2);
  font-size: var(--font-size-scale-down-01);
}

.status:not(:empty) {
  padding: 8px 16px;
  border-top: 1px solid var(--vp-c-divider);
}
</style>
