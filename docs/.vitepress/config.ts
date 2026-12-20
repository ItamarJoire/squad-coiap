import { defineConfig, type DefaultTheme } from 'vitepress'

const nome = 'Squad COIAP'

// No GitHub Pages o site fica em /squad-coiap/: o workflow de deploy passa esse caminho
// em BASE_PATH. Rodando local, fica na raiz.
const base = process.env.BASE_PATH ?? '/'

// Seções que aparecem no menu, mas ainda não abrem: o time vê o que vem por aí sem
// perder o foco. Para liberar uma seção, tire a pasta daqui e o emConstrucao() do menu.
const pastasEmConstrucao = ['git/']
const estaEmConstrucao = (caminho: string) =>
  pastasEmConstrucao.some((pasta) => caminho.startsWith(pasta))

// Grupo do menu com selo "Em construção" e itens sem link.
function emConstrucao(grupo: DefaultTheme.SidebarItem): DefaultTheme.SidebarItem {
  return {
    ...grupo,
    text: `${grupo.text} <span class="selo-em-construcao">Em construção</span>`,
    items: grupo.items?.map(({ link, ...item }) => ({
      ...item,
      text: `<span class="item-bloqueado">${item.text}</span>`
    }))
  }
}

export default defineConfig({
  lang: 'pt-BR',
  title: nome,
  // Aba no padrão dos sistemas da DAFN: "Página • Sistema - ITI"
  titleTemplate: `:title • ${nome} - ITI`,
  description: 'Padrões da COIAP/DAFN para criar e manter os sistemas da equipe.',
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
    sidebar: [
      {
        text: 'Criando repositório',
        collapsed: false,
        items: [
          { text: 'Estrutura no GitLab', link: '/repositorio/estrutura' },
          { text: 'Documentação', link: '/repositorio/documentacao' },
          { text: 'Wiki', link: '/repositorio/wiki' },
          { text: 'Imagem do repositório', link: '/repositorio/imagem' }
        ]
      },
      emConstrucao({
        text: 'Fluxo no Git',
        collapsed: false,
        items: [
          { text: 'Branches', link: '/git/branches' },
          { text: 'Commits', link: '/git/commits' },
          { text: 'Merge requests', link: '/git/merge-requests' },
          { text: 'Versionamento', link: '/git/versionamento' }
        ]
      })
    ],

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
