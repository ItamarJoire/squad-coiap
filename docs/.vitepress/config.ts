import { defineConfig } from 'vitepress'

const nome = 'Squad COIAP'

export default defineConfig({
  lang: 'pt-BR',
  title: nome,
  // Aba no padrão dos sistemas da DAFN: "Página • Sistema - ITI"
  titleTemplate: `:title • ${nome} - ITI`,
  description: 'Padrões da COIAP/DAFN para criar e manter os sistemas da equipe.',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],

  themeConfig: {
    logo: { light: '/logo-digital.svg', dark: '/logo-digital-escuro.svg', alt: '' },
    siteTitle: nome,

    nav: [{ text: 'Padrão de repositório', link: '/repositorio/imagem', activeMatch: '^/repositorio/' }],

    sidebar: {
      '/repositorio/': [
        {
          text: 'Padrão de repositório',
          items: [{ text: 'Imagem do repositório', link: '/repositorio/imagem' }]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar na documentação' },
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
