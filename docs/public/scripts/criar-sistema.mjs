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
 * - README no modelo da documentação, já com o nome do sistema e os links;
 * - modelo de descrição de merge request em .gitlab/merge_request_templates;
 * - Wiki ligada só na API;
 * - avatar no subgrupo e nos dois projetos (opcional).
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

// Modelos de README, iguais aos de docs/repositorio/documentacao.md. Se mudar lá, atualize aqui.
const MODELO_README_FRONT = `# <Nome do sistema> (<SIGLA>): front-end

> <Uma frase: o que o sistema faz e para quem.>

![Versão](https://badgen.net/badge/Versao/v1.0.0/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / <coordenação> |
| **Responsável técnico** | <Nome> (<e-mail>) |
| **Dono do produto** | <Nome> (<e-mail>) |
| **Situação** | Em desenvolvimento / Em homologação / Em produção |
| **API** | [<sistema>-api](https://git.iti.gov.br/dafn/<sistema>/<sistema>-api) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/<sistema>/<sistema>-api/-/wikis/home) |

---

## Sumário

- [Visão geral](#visão-geral)
- [Setup rápido](#setup-rápido)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Documentação complementar](#documentação-complementar)
- [Suporte](#suporte)

---

## Visão geral

<!-- 1 parágrafo. O que este front-end entrega. Negócio, perfis e arquitetura ficam na Wiki. -->
<O que a pessoa faz nesta aplicação.> Para entender o sistema, leia a [Wiki](<link da wiki>).

### Stack

<!-- Fixe as versões: "Node 20.x", não "Node". -->

| Tecnologia | Versão |
|---|---|
| React + TypeScript | <versão> |
| Vite | <versão> |
| Node (build) | <versão> |
| Nginx (produção) | <versão> |

---

## Setup rápido

### Pré-requisitos

| Ferramenta | Versão mínima | Verificar com |
|---|---|---|
| Git | 2.40 | \`git --version\` |
| Docker | 24 | \`docker --version\` |
| Docker Compose | v2 | \`docker compose version\` |

**Acessos necessários antes de começar:**

- VPN / rede interna do ITI.
- Perfil no Login Universal: peça a alguém com perfil Admin.
- A API do sistema rodando no ambiente: veja o [README da API](<link da api>).

### Ambientes

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| **Branch** | \`dev\` | \`homologacao\` | \`main\` |
| **Front-end** | \`<url>\` | \`<url>\` | \`<url>\` |
| **API usada** | \`<url>/api\` | \`<url>/api\` | \`<url>/api\` |
| **Login** | \`<url>\` | \`<url>\` | \`<url>\` |

#### Passo 1 - Clonar a branch do ambiente

\`\`\`bash
git clone -b <BRANCH> https://git.iti.gov.br/dafn/<sistema>/<sistema>-front.git
cd <sistema>-front
\`\`\`

#### Passo 2 - Configurar o \`.env\`

Copie o \`.env.example\` para \`.env\` e preencha:

\`\`\`dotenv
VITE_BACKEND=<url da api>/api
VITE_LOGIN_URL=<url do front do login>
\`\`\`

| Variável | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| \`VITE_BACKEND\` | \`<url>\` | \`<url>\` | \`<url>\` |
| \`VITE_LOGIN_URL\` | \`<url>\` | \`<url>\` | \`<url>\` |

> 🛑 As variáveis \`VITE_*\` são gravadas **no build**, não lidas quando o container sobe. Para trocar um valor, **reconstrua** a imagem (\`--build\`). Mudar o \`.env\` depois do build não tem efeito.

#### Passo 3 - Subir o container

\`\`\`bash
docker compose up -d --build
\`\`\`

#### Passo 4 - Verificar

\`\`\`bash
docker compose ps        # container em "running"
docker compose logs -f   # acompanhe o boot
\`\`\`

Abra \`<url do front-end>\` no navegador: a aplicação deve redirecionar para o login do ambiente.

---

## Estrutura de pastas

<!-- Só os 2 primeiros níveis. Explique o que NÃO é óbvio. -->

\`\`\`text
<sistema>-front/
├── public/
├── src/
│   ├── assets/        # Imagens
│   ├── components/    # Uma pasta por funcionalidade (tela, hooks, chamadas à API)
│   ├── context/       # Contextos React, como o do login
│   ├── pages/         # Páginas
│   ├── routes/        # Rotas
│   ├── services/      # Chamadas à API
│   ├── utils/         # Formatação, cálculos e outras funções reutilizáveis
│   ├── App.tsx
│   └── main.tsx
├── .env.example       # Variáveis sem valores reais
├── docker-compose.yml
├── Dockerfile         # Build do Vite + Nginx
└── README.md
\`\`\`

## Documentação complementar

| Documento | Onde |
|---|---|
| Wiki do sistema (negócio, arquitetura, fluxos) | [Wiki](<link da wiki>) |
| README da API | [<sistema>-api](<link da api>) |

## Suporte

- **Dúvidas técnicas:** <Nome> (<e-mail>)

<sub>Uso interno do ITI.</sub>
`

const MODELO_README_API = `# <Nome do sistema> (<SIGLA>): API

> <Uma frase: o que o sistema faz e para quem.>

![Versão](https://badgen.net/badge/Versao/v1.0.0/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / <coordenação> |
| **Responsável técnico** | <Nome> (<e-mail>) |
| **Dono do produto** | <Nome> (<e-mail>) |
| **Situação** | Em desenvolvimento / Em homologação / Em produção |
| **Front-end** | [<sistema>-front](https://git.iti.gov.br/dafn/<sistema>/<sistema>-front) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/<sistema>/<sistema>-api/-/wikis/home) |

---

## Sumário

- [Visão geral](#visão-geral)
- [Setup rápido](#setup-rápido)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Documentação complementar](#documentação-complementar)
- [Suporte](#suporte)

---

## Visão geral

<!-- 1 parágrafo. O que esta API faz e com quem conversa. Negócio, perfis e arquitetura ficam na Wiki. -->
<O que a API expõe, rotinas agendadas e integrações.> Para entender o sistema, leia a [Wiki](<link da wiki>).

### Stack

<!-- Fixe as versões: "Java 17", não "Java". -->

| Tecnologia | Versão |
|---|---|
| Java | <versão> |
| Spring Boot | <versão> |
| Maven (wrapper \`./mvnw\`) | <versão> |
| PostgreSQL | <versão> |

---

## Setup rápido

### Pré-requisitos

| Ferramenta | Versão mínima | Verificar com |
|---|---|---|
| Git | 2.40 | \`git --version\` |
| Docker | 24 | \`docker --version\` |
| Docker Compose | v2 | \`docker compose version\` |
| Java | <versão> | \`java -version\` |

**Acessos necessários antes de começar:**

- VPN / rede interna do ITI.
- Usuário no banco do ambiente: peça ao responsável técnico.
- <Outros acessos: API externa, servidor de e-mail...>

<!-- Se o banco não sobe pelo compose, diga isso aqui. -->
O banco de dados **não sobe pelo compose**: é externo e já existe em cada ambiente.

### Ambientes

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| **Branch** | \`dev\` | \`homologacao\` | \`main\` |
| **API** | \`<url>/api\` | \`<url>/api\` | \`<url>/api\` |
| **Front-end liberado no CORS** | \`<url>\` | \`<url>\` | \`<url>\` |

#### Passo 1 - Clonar a branch do ambiente

\`\`\`bash
git clone -b <BRANCH> https://git.iti.gov.br/dafn/<sistema>/<sistema>-api.git
cd <sistema>-api
\`\`\`

#### Passo 2 - Preparar o host

<!-- Pastas montadas como volume, certificados etc. Apague se não houver. -->

\`\`\`bash
sudo mkdir -p <pasta no host>
\`\`\`

Crie a pasta **antes** de subir o container. Se o Docker criar sozinho, ela nasce com dono \`root\` e a aplicação não consegue gravar.

#### Passo 3 - Configurar o \`.env\`

Copie o \`.env.example\` para \`.env\` e preencha. Os valores de cada variável estão em [Variáveis de ambiente](#variáveis-de-ambiente).

#### Passo 4 - Subir o container

\`\`\`bash
docker compose up -d --build
\`\`\`

O build compila o projeto dentro da imagem (\`./mvnw package -DskipTests\`). A primeira vez baixa as dependências do Maven e leva alguns minutos.

#### Passo 5 - Verificar

\`\`\`bash
docker compose ps                  # container em "running"
curl <url da api>/api/versao       # deve responder a versão
docker compose logs -f             # acompanhe o boot
\`\`\`

---

## Variáveis de ambiente

<!-- Senhas e tokens NUNCA entram aqui. Diga onde conseguir o valor. -->

\`\`\`dotenv
# Banco - formato host:porta/banco (sem "jdbc:" nem "http://")
DATABASE_URL=<host>:5432/<banco>
DATABASE_USER=<usuário>
DATABASE_PASSWORD=<senha>

# Origem liberada no CORS: a URL do front-end deste sistema
IP_FRONTEND=<url do front-end>

# Back-end do Login Universal, para validar o token
BACKEND_LOGIN_UNIVERSAL=<url>
\`\`\`

| Variável | Para que serve | Desenvolvimento | Homologação | Produção |
|---|---|---|---|---|
| \`DATABASE_URL\` | Endereço do banco | \`<host>:5432/<banco>\` | \`<...>\` | \`<...>\` |
| \`DATABASE_USER\` | Usuário do banco | Peça ao responsável técnico | | |
| \`DATABASE_PASSWORD\` | Senha do banco | Peça ao responsável técnico | | |
| \`IP_FRONTEND\` | Origem liberada no CORS | \`<url>\` | \`<url>\` | \`<url>\` |
| \`BACKEND_LOGIN_UNIVERSAL\` | Validação do token | \`<url>\` | \`<url>\` | \`<url>\` |

---

## Estrutura de pastas

<!-- Só os 2 primeiros níveis. Explique o que NÃO é óbvio. -->

\`\`\`text
<sistema>-api/
├── src/
│   ├── main/
│   │   ├── java/br/gov/iti/<sistema>/   # Controllers, services, repositórios
│   │   └── resources/                   # application.properties, queries SQL, templates de e-mail
│   └── test/
├── .env.example       # Variáveis sem valores reais
├── docker-compose.yml
├── Dockerfile
├── mvnw
├── pom.xml
└── README.md
\`\`\`

## Documentação complementar

| Documento | Onde |
|---|---|
| Wiki do sistema (negócio, arquitetura, fluxos) | [Wiki](<link da wiki>) |
| README do front-end | [<sistema>-front](<link do front>) |

## Suporte

- **Dúvidas técnicas:** <Nome> (<e-mail>)

<sub>Uso interno do ITI.</sub>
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
    .replace(/[\u0300-\u036f]/g, '')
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

// Preenche no modelo de README o que dá para saber pelo nome do sistema.
// O resto (sigla, responsáveis, URLs dos ambientes, versões) fica entre < > para a equipe completar.
function montarReadme({ nome, grupo, caminho, tipo }) {
  const base = `${GITLAB_URL}/${grupo}/${caminho}`
  const front = `${base}/${caminho}-front`
  const api = `${base}/${caminho}-api`
  const wiki = `${api}/-/wikis/home`
  const pacote = caminho.replace(/-/g, '') // pacote Java não aceita hífen

  return (tipo === 'front' ? MODELO_README_FRONT : MODELO_README_API)
    .replaceAll('<Nome do sistema>', nome)
    .replaceAll('https://git.iti.gov.br/dafn/<sistema>', base)
    .replaceAll('br/gov/iti/<sistema>/', `br/gov/iti/${pacote}/`)
    .replaceAll('<sistema>', caminho)
    .replaceAll('<link da wiki>', wiki)
    .replaceAll('<link da api>', api)
    .replaceAll('<link do front>', front)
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

  // README e modelo de MR entram em main antes das outras branches, para todas nascerem com eles.
  console.log('  Adicionando o README e o modelo de merge request')
  await api('POST', `/projects/${id}/repository/commits`, {
    branch: 'main',
    commit_message: 'docs: adiciona README e modelo de merge request',
    actions: [
      { action: 'update', file_path: 'README.md', content: montarReadme({ nome, grupo, caminho, tipo }) },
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
    console.log('Uso: node criar-sistema.mjs --nome "Meu Sistema" [--caminho meu-sistema] [--grupo dafn] [--avatar avatar.png] [--simular]')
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
    await criarProjeto({ nome: args.nome, grupo: args.grupo, caminho, subgrupo, tipo, avatar })
  }

  console.log('\nFalta só adicionar as pessoas como membros do subgrupo.\n')
}

main().catch((erro) => sair(erro.message))
