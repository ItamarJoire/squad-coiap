import { reactive } from 'vue'

/**
 * Estado da conferência da página atual, compartilhado entre a lista
 * (<Conferencia>) e o resumo da lateral (<ResumoConferencia>).
 * Fica só na memória: ao sair da página, a lista é desmontada e zera.
 */
export const conferencia = reactive({
  total: 0,
  marcados: 0,
  /** id do título da seção, para o link do resumo */
  ancora: ''
})
