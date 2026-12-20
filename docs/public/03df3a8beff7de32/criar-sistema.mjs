#!/usr/bin/env node
/*
 * Cria no GitLab o subgrupo de um sistema, com os projetos <sistema>-front,
 * <sistema>-api e <sistema>-execucao já no padrão da DAFN:
 *
 * - branches producao e homologacao, com homologacao como branch padrão;
 * - branches protegidas (ninguém faz push direto; merge em homologacao por
 *   Developers e Maintainers, em producao só por Maintainers);
 * - tags v* protegidas (só Maintainers criam);
 * - opções de merge request (merge commit, squash sugerido, apagar a branch
 *   depois do merge, threads resolvidas antes do merge);
 * - README no modelo da documentação, já com o nome do sistema e os links;
 * - descrição de cada projeto igual ao título do README;
 * - modelo de descrição de merge request em .gitlab/merge_request_templates;
 * - Wiki ligada só na execução;
 * - avatar no subgrupo e nos três projetos (opcional).
 *
 * Uso (PowerShell):
 *   $env:GITLAB_TOKEN = "<token>"
 *   node criar-sistema.mjs --nome "Meu Sistema" --avatar .\avatar.png
 *
 * Uso (Bash):
 *   GITLAB_TOKEN=<token> node criar-sistema.mjs --nome "Meu Sistema" --avatar ./avatar.png
 *
 * Opções:
 *   --nome      Nome do sistema, como aparece no GitLab (obrigatório)
 *   --caminho   Caminho do subgrupo. Padrão: o nome em minúsculas, sem acento, com hífen
 *   --descricao Descrição do subgrupo: o que o sistema faz, em uma frase
 *   --grupo     Grupo onde o subgrupo é criado. Padrão: dafn
 *   --avatar    PNG do avatar (até 200 KiB), aplicado ao subgrupo e aos três projetos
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
const TOKEN = process.env.GITLAB_TOKEN?.trim()

// Níveis de acesso da API do GitLab
const NINGUEM = 0
const DEVELOPER = 30
const MAINTAINER = 40

const BRANCHES = [
  { nome: 'producao', merge: MAINTAINER },
  { nome: 'homologacao', merge: DEVELOPER }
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

// Modelos de README, iguais aos de docs/.vitepress/theme/modelos (página Documentação).
// Se mudar lá, atualize aqui.
const MODELOS_README = {
  front: `# Controle de Vistorias - front

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **API** | [controle-vistorias-api](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

Aplicação web em React 18 + TypeScript + Vite. Este README cobre só o front. Para subir o sistema inteiro, veja o [projeto de execução](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao).

## Pré-requisitos

- Node 20.11.1
- Gerenciador de pacotes: npm, versão 10.2.4

## Configuração

1. Copie \`.env.example\` para \`.env\`.
2. Preencha as variáveis:

| Variável | Para que serve | Exemplo (sem valor real) |
|---|---|---|
| \`VITE_API_URL\` | URL base da API | \`http://localhost:8080\` |
| \`VITE_LOGIN_URL\` | Tela de login do Login Universal | \`https://login-dev.exemplo.gov.br\` |
| \`VITE_AMBIENTE\` | Nome do ambiente, mostrado no topo da tela | \`dev\` |

## Como rodar

\`\`\`bash
npm ci
npm run dev
\`\`\`

Acesse \`http://localhost:5173\`.

## Como testar

\`\`\`bash
npm test
\`\`\`

## Estrutura de pastas

- \`src/features/\`: funcionalidades, uma pasta por tema (\`vistorias\`, \`agenda\`, \`relatorios\`)
- \`src/components/\`: componentes compartilhados (design system DAFN)

## Padrões

- Design system DAFN: pacote \`componentes-react-dafn\`
`,

  api: `# Controle de Vistorias - api

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **Front** | [controle-vistorias-front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

API em Java 17 + Spring Boot 3.2. Este README cobre só a API. Para subir o sistema inteiro, veja o [projeto de execução](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao).

## Pré-requisitos

- Java (JDK) 17.0.10
- Maven 3.9.6 (já vem no projeto, pelo \`./mvnw\`)
- Acesso ao banco de dev (PostgreSQL 19.0), pela rede interna ou VPN

## Configuração

1. Copie \`.env.example\` para \`.env\`.
2. Preencha as variáveis:

| Variável | Para que serve | Exemplo (sem valor real) |
|---|---|---|
| \`DB_HOST\` | Host do PostgreSQL | \`192.0.2.15\` |
| \`DB_PORT\` | Porta do PostgreSQL | \`5432\` |
| \`DB_NAME\` | Nome do banco | \`dafn\` |
| \`DB_USER\` | Usuário do banco | Peça ao responsável técnico |
| \`DB_PASSWORD\` | Senha do banco | Peça ao responsável técnico |
| \`CORS_ORIGEM\` | URL do front liberada no CORS | \`http://localhost:5173\` |
| \`LOGIN_URL\` | Login Universal, para validar o token | \`https://login-dev.exemplo.gov.br\` |

Para testar, a API usa o banco de dev. Não é preciso subir banco local. O que é cada schema, tabela e coluna está no [dicionário de dados](https://git.iti.gov.br/dafn/banco-de-dados/dicionario-de-dados).

## Como rodar

\`\`\`bash
./mvnw spring-boot:run
\`\`\`

A API responde em \`http://localhost:8080/health\`.

## Como testar

\`\`\`bash
./mvnw test
\`\`\`

## Endpoints principais

- Vistorias: \`GET /vistorias\`, \`POST /vistorias\` e \`GET /vistorias/{id}\`
- Agenda: \`GET /agenda?data=2026-01-15\`
- Contrato completo: \`http://localhost:8080/swagger-ui.html\`
`,

  execucao: `# Controle de Vistorias - execução local

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **Front** | [controle-vistorias-front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front) |
| **API** | [controle-vistorias-api](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

Este projeto reúne o que é preciso para subir o sistema completo. Front e API têm seus próprios READMEs, linkados abaixo.

- [Front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front)
- [API](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api)

## Pré-requisitos

- Node 20.11.1, Java (JDK) 17.0.10
- Acesso à rede interna ou VPN, para o banco e os serviços de dev

## Ordem para subir

O banco é o de dev: não há banco para subir no seu computador.

1. **API:** com o \`.env\` apontando para o banco de dev, suba com \`./mvnw spring-boot:run\` e confirme em \`http://localhost:8080/health\`.
2. **Front:** suba com \`npm run dev\` e acesse \`http://localhost:5173\`.

## Ambientes

| Ambiente | Banco | API | Acesso |
|---|---|---|---|
| dev | \`192.0.2.15:5432\` | \`http://192.0.2.20:8080\` | rede interna / VPN |
| hmg | \`198.51.100.15:5432\` | \`https://vistorias-hmg.exemplo.gov.br/api\` | perfil de homologação |
| prd | \`203.0.113.15:5432\` | \`https://vistorias.exemplo.gov.br/api\` | somente produção |

Troque de ambiente trocando o \`.env\` correspondente. Os valores reais ficam no cofre de senhas da equipe, nunca no repositório.

## Se algo travar

Registre aqui o problema e a solução, para o próximo não travar no mesmo ponto.

| Sintoma | Causa | Solução |
|---|---|---|
| A API não sobe: \`Connection refused\` no banco | Fora da VPN | Conecte na VPN e suba de novo |
| O front abre, mas a lista de vistorias fica vazia | \`VITE_API_URL\` apontando para hmg | Corrija o \`.env\` do front e reinicie o \`npm run dev\` |
| Erro de CORS no navegador | \`CORS_ORIGEM\` diferente da URL do front | Use \`http://localhost:5173\` no \`.env\` da API |
`
}

// Descrição de cada projeto: o mesmo texto do título do README.
const DESCRICOES = { front: 'front', api: 'api', execucao: 'execução local' }

const TIPOS = ['front', 'api', 'execucao']

const { values: args } = parseArgs({
  options: {
    nome: { type: 'string' },
    caminho: { type: 'string' },
    descricao: { type: 'string' },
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
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Interrompe o script: o main().catch mostra a mensagem. Não use process.exit aqui:
// no Windows, sair logo depois de um fetch derruba o Node com "Assertion failed".
function sair(mensagem) {
  throw new Error(mensagem)
}

// O que fazer nos erros de acesso mais comuns do GitLab
const AJUDA_ERRO = {
  401: 'O GitLab não aceitou o token: ele está errado, expirou ou foi revogado. Crie outro em Edit profile › Access tokens, com o escopo "api", defina de novo a variável GITLAB_TOKEN neste mesmo terminal e rode outra vez.',
  403: 'O token é válido, mas não tem permissão. Confira se ele tem o escopo "api" e se você pode criar subgrupos e projetos no grupo.'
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
    const ajuda = AJUDA_ERRO[resposta.status]
    const erro = new Error(
      `${metodo} ${caminho} respondeu ${resposta.status}: ${JSON.stringify(detalhe)}${ajuda ? `\n\n${ajuda}` : ''}`
    )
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

// Os modelos vêm com um sistema fictício. Troca o que dá para saber pelo nome do sistema:
// nome, caminho, links entre os projetos e versão inicial. O resto (pessoas, IPs,
// variáveis, comandos) continua do exemplo, para a equipe trocar pelos dados reais.
const EXEMPLO = { nome: 'Controle de Vistorias', caminho: 'controle-vistorias', versao: 'v1.4.2' }

function montarReadme({ nome, grupo, caminho, tipo }) {
  const base = `${GITLAB_URL}/${grupo}/${caminho}`

  return MODELOS_README[tipo]
    .replaceAll(EXEMPLO.nome, nome)
    .replaceAll(`https://git.iti.gov.br/dafn/${EXEMPLO.caminho}`, base)
    .replaceAll(EXEMPLO.caminho, caminho)
    .replaceAll(EXEMPLO.versao, 'v0.1.0')
}

async function criarProjeto({ nome, grupo, caminho, subgrupo, tipo, avatar }) {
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
    description: `${nome} - ${DESCRICOES[tipo]}`,
    namespace_id: subgrupo.id,
    visibility: 'private',
    initialize_with_readme: true,
    default_branch: 'producao',
    merge_method: 'merge',
    squash_option: 'default_on',
    remove_source_branch_after_merge: true,
    only_allow_merge_if_all_discussions_are_resolved: true,
    wiki_access_level: tipo === 'execucao' ? 'enabled' : 'disabled'
  })
  const id = projeto.id

  // README e modelo de MR entram em producao antes de criar homologacao, para as duas nascerem com eles.
  console.log('  Adicionando o README e o modelo de merge request')
  await api('POST', `/projects/${id}/repository/commits`, {
    branch: 'producao',
    commit_message: 'docs: adiciona README e modelo de merge request',
    actions: [
      { action: 'update', file_path: 'README.md', content: montarReadme({ nome, grupo, caminho, tipo }) },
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
    console.log('Uso: node criar-sistema.mjs --nome "Meu Sistema" [--caminho meu-sistema] [--descricao "O que o sistema faz"] [--grupo dafn] [--avatar avatar.png] [--simular]')
    return
  }

  if (typeof fetch !== 'function' || typeof FormData !== 'function') sair('use o Node 18 ou superior.')
  if (!args.nome) sair('informe o nome do sistema com --nome "Nome do Sistema".')
  if (!TOKEN && !args.simular) sair('defina a variável GITLAB_TOKEN com um token pessoal de escopo "api".')
  if (TOKEN?.includes('<') && !args.simular) sair('a variável GITLAB_TOKEN ainda está com o texto de exemplo. Troque pelo seu token, sem os sinais < e >.')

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
      ...(args.descricao && { description: args.descricao }),
      parent_id: grupo.id,
      visibility: 'private'
    })
    if (avatar) {
      console.log('  Enviando o avatar')
      await enviarAvatar(`/groups/${subgrupo.id}`, avatar)
    }
  }

  for (const tipo of TIPOS) {
    await criarProjeto({ nome: args.nome, grupo: args.grupo, caminho, subgrupo, tipo, avatar })
  }

  console.log('\nFalta só adicionar as pessoas como membros do subgrupo.\n')
}

main().catch((erro) => {
  console.error(`\nErro: ${erro.message}\n`)
  process.exitCode = 1
})
