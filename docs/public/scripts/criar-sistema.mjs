#!/usr/bin/env node
/*
 * Cria no GitLab o subgrupo de um sistema, com os projetos <sistema>-front e
 * <sistema>-api já no padrão da DAFN:
 *
 * - branches main, homologacao e dev, com dev como branch padrão;
 * - branches protegidas (ninguém faz push direto; merge em dev por Developers,
 *   em homologacao e main só por Maintainers);
 * - tags v* protegidas (só Maintainers criam);
 * - opções de merge request (merge commit, squash sugerido, apagar a branch
 *   depois do merge, threads resolvidas antes do merge);
 * - modelo de descrição de merge request em .gitlab/merge_request_templates;
 * - Wiki ligada só na API;
 * - avatar no subgrupo e nos dois projetos (opcional).
 *
 * Uso (PowerShell):
 *   $env:GITLAB_TOKEN = "<token>"
 *   node criar-sistema.mjs --nome "Meu Certificado" --avatar .\avatar-mc.png
 *
 * Uso (Bash):
 *   GITLAB_TOKEN=<token> node criar-sistema.mjs --nome "Meu Certificado" --avatar ./avatar-mc.png
 *
 * Opções:
 *   --nome      Nome do sistema, como aparece no GitLab (obrigatório)
 *   --caminho   Caminho do subgrupo. Padrão: o nome em minúsculas, sem acento, com hífen
 *   --grupo     Grupo onde o subgrupo é criado. Padrão: dafn
 *   --avatar    PNG do avatar (até 200 KiB), aplicado ao subgrupo e aos dois projetos
 *   --simular   Só mostra o que seria feito, sem chamar o GitLab
 *
 * Variáveis de ambiente:
 *   GITLAB_TOKEN  Token pessoal com o escopo "api" (obrigatório, exceto com --simular)
 *   GITLAB_URL    Endereço do GitLab. Padrão: https://git.iti.gov.br
 *
 * Requer Node 18 ou superior. Não altera projetos que já existem.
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
  { nome: 'main', merge: MAINTAINER },
  { nome: 'homologacao', merge: MAINTAINER },
  { nome: 'dev', merge: DEVELOPER }
]

const PESO_MAXIMO_AVATAR = 200 * 1024

const MODELO_MR = `## O que muda

<!-- Em 1 a 3 frases. -->

## Por quê

Refs #<número da issue>

## Como testar

1.
2.

## Telas

<!-- Front-end: antes e depois. Apague se não houver. -->

## Conferência

- [ ] Testei no meu ambiente
- [ ] Atualizei o README, se mudou variável, porta ou passo do setup
- [ ] Atualizei o \`.env.example\`, se criei variável
- [ ] Não há senha, token nem usuário real no código
- [ ] Descrevi acima a mudança de banco, se houver
`

const { values: args } = parseArgs({
  options: {
    nome: { type: 'string' },
    caminho: { type: 'string' },
    grupo: { type: 'string', default: 'dafn' },
    avatar: { type: 'string' },
    simular: { type: 'boolean', default: false },
    ajuda: { type: 'boolean', short: 'h', default: false }
  }
})

const enc = encodeURIComponent

function paraCaminho(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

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
    opcoes.headers['Content-Type'] = 'application/json'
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

async function criarProjeto({ grupo, caminho, subgrupo, tipo, avatar }) {
  const nomeProjeto = `${caminho}-${tipo}`
  const caminhoCompleto = `${grupo}/${caminho}/${nomeProjeto}`
  console.log(`\n${nomeProjeto}`)

  const existente = await buscar(`/projects/${enc(caminhoCompleto)}`)
  if (existente) {
    console.log(`  Já existe. Não alterei nada: ${existente.web_url}`)
    return
  }

  console.log('  Criando o projeto')
  const projeto = await api('POST', '/projects', {
    name: nomeProjeto,
    path: nomeProjeto,
    namespace_id: subgrupo.id,
    visibility: 'private',
    initialize_with_readme: true,
    default_branch: 'main',
    merge_method: 'merge',
    squash_option: 'default_on',
    remove_source_branch_after_merge: true,
    only_allow_merge_if_all_discussions_are_resolved: true,
    wiki_access_level: tipo === 'api' ? 'enabled' : 'disabled'
  })
  const id = projeto.id

  // O modelo de MR entra em main antes das outras branches, para todas nascerem com ele.
  console.log('  Adicionando o modelo de merge request')
  await api('POST', `/projects/${id}/repository/commits`, {
    branch: 'main',
    commit_message: 'chore: adiciona modelo de merge request',
    actions: [
      { action: 'create', file_path: '.gitlab/merge_request_templates/Default.md', content: MODELO_MR }
    ]
  })

  console.log('  Criando as branches homologacao e dev')
  await api('POST', `/projects/${id}/repository/branches`, { branch: 'homologacao', ref: 'main' })
  await api('POST', `/projects/${id}/repository/branches`, { branch: 'dev', ref: 'main' })

  console.log('  Definindo dev como branch padrão')
  await api('PUT', `/projects/${id}`, { default_branch: 'dev' })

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

  console.log('  Protegendo as tags de versão (v*)')
  await api('POST', `/projects/${id}/protected_tags`, { name: 'v*', create_access_level: MAINTAINER })

  if (avatar) {
    console.log('  Enviando o avatar')
    await enviarAvatar(`/projects/${id}`, avatar)
  }

  console.log(`  Pronto: ${projeto.web_url ?? `${GITLAB_URL}/${caminhoCompleto}`}`)
}

async function main() {
  if (args.ajuda) {
    console.log('Uso: node criar-sistema.mjs --nome "Meu Certificado" [--caminho meu-certificado] [--grupo dafn] [--avatar avatar.png] [--simular]')
    return
  }

  if (typeof fetch !== 'function' || typeof FormData !== 'function') sair('use o Node 18 ou superior.')
  if (!args.nome) sair('informe o nome do sistema com --nome "Nome do Sistema".')
  if (!TOKEN && !args.simular) sair('defina a variável GITLAB_TOKEN com um token pessoal de escopo "api".')

  const caminho = args.caminho ? paraCaminho(args.caminho) : paraCaminho(args.nome)
  if (!caminho) sair('não consegui montar o caminho a partir do nome. Use --caminho.')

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
  console.log(`Sistema: ${args.nome} → ${args.grupo}/${caminho}`)
  if (args.simular) console.log('Modo simulação: nada será criado.')

  const grupo = await api('GET', `/groups/${enc(args.grupo)}`)

  console.log(`\nSubgrupo ${args.grupo}/${caminho}`)
  let subgrupo = await buscar(`/groups/${enc(`${args.grupo}/${caminho}`)}`)
  if (subgrupo) {
    console.log('  Já existe. Vou criar dentro dele só os projetos que faltam.')
  } else {
    console.log('  Criando o subgrupo')
    subgrupo = await api('POST', '/groups', {
      name: args.nome,
      path: caminho,
      parent_id: grupo.id,
      visibility: 'private'
    })
    if (avatar) {
      console.log('  Enviando o avatar')
      await enviarAvatar(`/groups/${subgrupo.id}`, avatar)
    }
  }

  for (const tipo of ['front', 'api']) {
    await criarProjeto({ grupo: args.grupo, caminho, subgrupo, tipo, avatar })
  }

  console.log('\nFalta só adicionar as pessoas como membros do subgrupo.\n')
}

main().catch((erro) => sair(erro.message))
