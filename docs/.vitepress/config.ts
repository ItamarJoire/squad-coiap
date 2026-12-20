import { defineConfig, type DefaultTheme } from 'vitepress'

const nome = 'Squad COIAP'

// No GitHub Pages o site fica em /squad-coiap/: o workflow de deploy passa esse caminho
// em BASE_PATH. Rodando local, fica na raiz.
const base = process.env.BASE_PATH ?? '/'

// Páginas que aparecem no menu, mas ainda não abrem: o time vê o que vem por aí sem
// perder o foco. Para liberar uma página, basta tirá-la desta lista.
const paginasEmConstrucao = ['git/commits', 'git/merge-requests', 'git/versionamento']
const estaEmConstrucao = (caminho: string) =>
  paginasEmConstrucao.includes(caminho.replace(/^\//, '').replace(/\.md$/, ''))

// No menu, a página em construção fica sem link, apagada e com cadeado.
function marcarEmConstrucao(itens: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] {
  return itens.map(({ link, ...item }) => {
    if (item.items) return { ...item, link, items: marcarEmConstrucao(item.items) }
    if (!link || !estaEmConstrucao(link)) return { ...item, link }
    return { ...item, text: `<span class="item-bloqueado" title="Em construção">${item.text}</span>` }
  })
}

export default defineConfig({
  lang: 'pt-BR',
  title: nome,
  // Aba no padrão dos sistemas da DAFN: "Página • Sistema - ITI"
  titleTemplate: `:title • ${nome} - ITI`,
  description: 'Padrões da COIAP/DAFN para desenvolver os sistemas: documentação, banco de dados, Design System e fluxo no Git.',
  base,
  // O head não recebe o base sozinho, por isso o caminho vai montado.
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]],

  // Quem chega numa página em construção (link no texto ou endereço digitado)
  // vê o aviso no lugar do conteúdo.
  transformPageData(pageData) {
    if (estaEmConstrucao(pageData.relativePath)) {
      pageData.frontmatter.layout = 'EmConstrucao'
    }
  },

  themeConfig: {
    logo: { light: '/logo-digital.svg', dark: '/logo-digital-escuro.svg', alt: '' },
    siteTitle: nome,

    // A mesma barra lateral em todas as páginas, com as seções em ordem de uso.
    // Com "collapsed" definido, o grupo ganha a seta para abrir e fechar. false = começa aberto.
    sidebar: marcarEmConstrucao([
      {
        text: 'Documentação',
        collapsed: false,
        items: [
          { text: 'Estrutura no GitLab', link: '/documentacao/estrutura' },
          { text: 'Sistemas', link: '/documentacao/sistemas' },
          { text: 'Banco de dados', link: '/documentacao/banco-de-dados' }
        ]
      },
      {
        text: 'Design System',
        collapsed: false,
        items: [
          { text: 'Tipos de sistema', link: '/design-system/tipos-de-sistema' },
          { text: 'Imagem do repositório', link: '/design-system/imagem' }
        ]
      },
      {
        text: 'Fluxo no Git',
        collapsed: false,
        items: [
          { text: 'Branches', link: '/git/branches' },
          { text: 'Commits', link: '/git/commits' },
          { text: 'Merge requests', link: '/git/merge-requests' },
          { text: 'Versionamento', link: '/git/versionamento' }
        ]
      }
    ]),

    search: {
      provider: 'local',
      options: {
        // Páginas em construção ficam fora da busca.
        async _render(src, env, md) {
          if (estaEmConstrucao(env.relativePath)) return ''
          const html = await md.renderAsync(src, env)
          return env.frontmatter?.search === false ? '' : html
        },
        translations: {
          // Mesmo texto do campo de busca do gov.br
          button: { buttonText: 'O que você procura?', buttonAriaLabel: 'Buscar na documentação' },
          modal: {
            displayDetails: 'Mostrar detalhes',
            resetButtonTitle: 'Limpar busca',
            backButtonTitle: 'Fechar busca',
            noResultsText: 'Nenhum resultado para',
            footer: { selectText: 'abrir', navigateText: 'navegar', closeText: 'fechar' }
          }
        }
      }
    },

    // Textos da interface em português
    outline: { level: [2, 3], label: 'Nesta página' },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Ativar modo claro',
    darkModeSwitchTitle: 'Ativar modo escuro',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
    langMenuLabel: 'Idioma',
    skipToContentLabel: 'Pular para o conteúdo',
    notFound: {
      title: 'Página não encontrada',
      quote: 'O endereço pode ter mudado ou a página ainda não foi escrita.',
      linkLabel: 'Ir para o início',
      linkText: 'Ir para o início'
    }
  }
})
