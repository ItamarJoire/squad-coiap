#!/usr/bin/env node
/*
 * Cria no GitLab o repositório do dicionário de dados, já no padrão da DAFN:
 *
 * - subgrupo banco-de-dados (Banco de dados) e projeto dicionario-de-dados;
 * - branches producao e homologacao, com homologacao como branch padrão;
 * - branches protegidas (ninguém faz push direto; merge em homologacao por
 *   Developers e Maintainers, em producao só por Maintainers);
 * - opções de merge request (merge commit, squash sugerido, apagar a branch
 *   depois do merge, threads resolvidas antes do merge);
 * - README no modelo da visão do banco e a pasta schemas/;
 * - modelo de descrição de merge request em .gitlab/merge_request_templates;
 * - Wiki desligada: o dicionário fica nos arquivos, para passar por merge request;
 * - avatar no subgrupo e no projeto (opcional).
 *
 * O banco é um só para todos os sistemas: rode uma vez, não a cada sistema.
 *
 * Uso (PowerShell):
 *   $env:GITLAB_TOKEN = "<token>"
 *   node criar-dicionario.mjs --avatar .\avatar.png
 *
 * Uso (Bash):
 *   GITLAB_TOKEN=<token> node criar-dicionario.mjs --avatar ./avatar.png
 *
 * Opções:
 *   --grupo     Grupo onde o subgrupo é criado. Padrão: dafn
 *   --avatar    PNG do avatar (até 200 KiB), aplicado ao subgrupo e ao projeto
 *   --simular   Só mostra o que seria feito, sem chamar o GitLab
 *
 * Variáveis de ambiente:
 *   GITLAB_TOKEN  Token pessoal com o escopo "api" (obrigatório, exceto com --simular)
 *   GITLAB_URL    Endereço do GitLab. Padrão: https://git.iti.gov.br
 *
 * Requer Node 18 ou superior. Não altera um projeto que já existe.
 */

import { readFile } from 'node:fs/promises'
import { basename } from 'node:path'
import { parseArgs } from 'node:util'

const GITLAB_URL = (process.env.GITLAB_URL || 'https://git.iti.gov.br').replace(/\/+$/, '')
const TOKEN = process.env.GITLAB_TOKEN

// Níveis de acesso da API do GitLab
const NINGUEM = 0
const DEVELOPER = 30
const MAINTAINER = 40

const BRANCHES = [
  { nome: 'producao', merge: MAINTAINER },
  { nome: 'homologacao', merge: DEVELOPER }
]

const SUBGRUPO = {
  nome: 'Banco de dados',
  caminho: 'banco-de-dados',
  descricao: 'Documentação do banco da DAFN'
}

const PROJETO = {
  nome: 'dicionario-de-dados',
  descricao: 'Dicionário de dados do banco da DAFN'
}

const PESO_MAXIMO_AVATAR = 200 * 1024

const MODELO_MR = `## O que muda

<!-- Schemas, tabelas ou colunas descritas ou alteradas. -->

## Por quê

<!-- Mudança no banco de dev, descrição que estava errada, item que estava "A confirmar"... -->

## Conferência

- [ ] Conferi no banco de dev que os nomes e os tipos estão como descrevi
- [ ] Atualizei a lista de schemas no README, se criei um arquivo de schema
- [ ] Não há dado real nos exemplos
`

// Modelo de README igual ao de docs/.vitepress/theme/modelos/dicionario-readme.md
// (página Banco de dados). Se mudar lá, atualize aqui.
const MODELO_README = `# Dicionário de dados

> O que é cada schema, tabela e coluna do banco da DAFN, para que serve e por que existe. Comece por aqui e siga para o schema que você procura.

| | |
|---|---|
| **Banco** | \`dafn\` |
| **SGBD** | PostgreSQL 19.0 |
| **Quem administra** | CITEC: servidor, backup, restauração e acessos |
| **Responsável por este dicionário** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Ambientes** | dev, hmg e prd, com a mesma estrutura. O acesso é pedido à CITEC |

## Como ler

O banco se divide em schemas. Cada schema tem um arquivo na pasta \`schemas/\`, com as tabelas dele e as colunas de cada tabela.

\`\`\`txt
banco dafn
└── schema           um arquivo em schemas/
    └── tabela       uma seção no arquivo do schema
        └── coluna   uma linha no quadro de colunas da tabela
\`\`\`

## Schemas

| Schema | O que reúne | Arquivo |
|---|---|---|
| \`cadastro\` | Pessoas físicas e jurídicas, usadas por vários sistemas | [cadastro.md](schemas/cadastro.md) |
| \`vistoria\` | Vistorias às ACs e ARs, do agendamento ao resultado | [vistoria.md](schemas/vistoria.md) |
| \`auditoria\` | Quem fez o quê e quando, em todos os schemas | [auditoria.md](schemas/auditoria.md) |

## Colunas que se repetem

Estas colunas aparecem em quase todas as tabelas e significam sempre a mesma coisa. Nos arquivos dos schemas, elas não são descritas de novo.

| Coluna | Tipo | O que significa |
|---|---|---|
| \`id\` | \`bigint\` | Identificador da linha, gerado pelo banco |
| \`criado_em\` | \`timestamptz\` | Quando a linha foi criada |
| \`atualizado_em\` | \`timestamptz\` | Quando a linha foi alterada pela última vez |
| \`ativo\` | \`boolean\` | \`false\` quando a linha foi desativada. Nada é apagado de verdade |

## Padrões de nome

- Tudo em minúsculas, com \`_\` entre as palavras: \`pessoa_juridica\`.
- Tabela no singular: \`vistoria\`, e não \`vistorias\`.
- Coluna que aponta para outra tabela leva o nome dela e \`_id\`: \`pessoa_juridica_id\`.

## Como manter

- **Mudou algo no banco de dev?** Atualize o dicionário no mesmo dia, por merge request.
- **Não sabe o significado de algo?** Escreva \`A confirmar\` e pergunte. Não invente.
- **Nada de dado real.** Nos exemplos, use valores fictícios.
`

// Git não guarda pasta vazia: o arquivo segura a pasta schemas/ até o primeiro schema.
const LEIA_SCHEMAS = `Um arquivo por schema, no modelo da página Banco de dados da documentação do time.
Quando o primeiro schema entrar, apague este arquivo.
`

const { values: args } = parseArgs({
  options: {
    grupo: { type: 'string', default: 'dafn' },
    avatar: { type: 'string' },
    simular: { type: 'boolean', default: false },
    ajuda: { type: 'boolean', short: 'h', default: false }
  }
})

const enc = encodeURIComponent

function sair(mensagem) {
  console.error(`\nErro: ${mensagem}\n`)
  process.exit(1)
}

async function api(metodo, caminho, corpo) {
  if (args.simular) {
    console.log(`    [simulação] ${metodo} ${caminho}`)
    return { id: 0 }
  }

  const opcoes = { method: metodo, headers: { 'PRIVATE-TOKEN': TOKEN } }
  if (corpo instanceof FormData) {
    opcoes.body = corpo
  } else if (corpo) {
    opcoes.headers['Content-Type'] = 'application/json; charset=utf-8'
    opcoes.body = JSON.stringify(corpo)
  }

  const resposta = await fetch(`${GITLAB_URL}/api/v4${caminho}`, opcoes)
  const texto = await resposta.text()
  let dados = null
  try {
    dados = texto ? JSON.parse(texto) : null
  } catch {
    dados = texto
  }

  if (!resposta.ok) {
    const detalhe = dados?.message ?? dados?.error ?? dados
    const erro = new Error(`${metodo} ${caminho} respondeu ${resposta.status}: ${JSON.stringify(detalhe)}`)
    erro.status = resposta.status
    throw erro
  }
  return dados
}

// GET que devolve null quando não existe
async function buscar(caminho) {
  if (args.simular) return null
  try {
    return await api('GET', caminho)
  } catch (erro) {
    if (erro.status === 404) return null
    throw erro
  }
}

async function enviarAvatar(caminhoApi, avatar) {
  if (!avatar) return
  const form = new FormData()
  form.append('avatar', new Blob([avatar.bytes], { type: 'image/png' }), avatar.nome)
  await api('PUT', caminhoApi, form)
}

async function criarProjeto({ grupo, subgrupo, avatar }) {
  const caminhoCompleto = `${grupo}/${SUBGRUPO.caminho}/${PROJETO.nome}`
  console.log(`\n${PROJETO.nome}`)

  const existente = await buscar(`/projects/${enc(caminhoCompleto)}`)
  if (existente) {
    console.log(`  Já existe. Não alterei nada: ${existente.web_url}`)
    return
  }

  console.log('  Criando o projeto')
  const projeto = await api('POST', '/projects', {
    name: PROJETO.nome,
    path: PROJETO.nome,
    description: PROJETO.descricao,
    namespace_id: subgrupo.id,
    visibility: 'private',
    initialize_with_readme: true,
    default_branch: 'producao',
    merge_method: 'merge',
    squash_option: 'default_on',
    remove_source_branch_after_merge: true,
    only_allow_merge_if_all_discussions_are_resolved: true,
    wiki_access_level: 'disabled'
  })
  const id = projeto.id

  // Tudo entra em producao antes de criar homologacao, para as duas nascerem iguais.
  console.log('  Adicionando o README, a pasta schemas/ e o modelo de merge request')
  await api('POST', `/projects/${id}/repository/commits`, {
    branch: 'producao',
    commit_message: 'docs: adiciona README, pasta de schemas e modelo de merge request',
    actions: [
      { action: 'update', file_path: 'README.md', content: MODELO_README },
      { action: 'create', file_path: 'schemas/LEIA-ME.txt', content: LEIA_SCHEMAS },
      { action: 'create', file_path: '.gitlab/merge_request_templates/Default.md', content: MODELO_MR }
    ]
  })

  console.log('  Criando a branch homologacao')
  await api('POST', `/projects/${id}/repository/branches`, { branch: 'homologacao', ref: 'producao' })

  // Toda branch nova sai de homologacao e volta para ela: assim o MR novo já aponta para lá.
  console.log('  Definindo homologacao como branch padrão')
  await api('PUT', `/projects/${id}`, { default_branch: 'homologacao' })

  console.log('  Protegendo as branches')
  for (const branch of BRANCHES) {
    // O GitLab já protege a branch inicial com outras regras: tira e protege de novo.
    try {
      await api('DELETE', `/projects/${id}/protected_branches/${enc(branch.nome)}`)
    } catch (erro) {
      if (erro.status !== 404) throw erro
    }
    await api('POST', `/projects/${id}/protected_branches`, {
      name: branch.nome,
      push_access_level: NINGUEM,
      merge_access_level: branch.merge,
      allow_force_push: false
    })
  }

  if (avatar) {
    console.log('  Enviando o avatar')
    await enviarAvatar(`/projects/${id}`, avatar)
  }

  console.log(`  Pronto: ${projeto.web_url ?? `${GITLAB_URL}/${caminhoCompleto}`}`)
}

async function main() {
  if (args.ajuda) {
    console.log('Uso: node criar-dicionario.mjs [--grupo dafn] [--avatar avatar.png] [--simular]')
    return
  }

  if (typeof fetch !== 'function' || typeof FormData !== 'function') sair('use o Node 18 ou superior.')
  if (!TOKEN && !args.simular) sair('defina a variável GITLAB_TOKEN com um token pessoal de escopo "api".')

  let avatar = null
  if (args.avatar) {
    let bytes
    try {
      bytes = await readFile(args.avatar)
    } catch {
      sair(`não encontrei o avatar em ${args.avatar}.`)
    }
    if (bytes.length > PESO_MAXIMO_AVATAR) sair('o avatar passa de 200 KiB. Exporte de novo pelo modelo do Figma.')
    avatar = { bytes, nome: basename(args.avatar) }
  }

  console.log(`GitLab: ${GITLAB_URL}`)
  console.log(`Dicionário de dados → ${args.grupo}/${SUBGRUPO.caminho}/${PROJETO.nome}`)
  if (args.simular) console.log('Modo simulação: nada será criado.')

  const grupo = await api('GET', `/groups/${enc(args.grupo)}`)

  console.log(`\nSubgrupo ${args.grupo}/${SUBGRUPO.caminho}`)
  let subgrupo = await buscar(`/groups/${enc(`${args.grupo}/${SUBGRUPO.caminho}`)}`)
  if (subgrupo) {
    console.log('  Já existe. Vou criar dentro dele só o projeto, se faltar.')
  } else {
    console.log('  Criando o subgrupo')
    subgrupo = await api('POST', '/groups', {
      name: SUBGRUPO.nome,
      path: SUBGRUPO.caminho,
      description: SUBGRUPO.descricao,
      parent_id: grupo.id,
      visibility: 'private'
    })
    if (avatar) {
      console.log('  Enviando o avatar')
      await enviarAvatar(`/groups/${subgrupo.id}`, avatar)
    }
  }

  await criarProjeto({ grupo: args.grupo, subgrupo, avatar })

  console.log('\nFalta só adicionar as pessoas como membros do subgrupo banco-de-dados.\n')
}

main().catch((erro) => sair(erro.message))
