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
 * - dicionário de exemplo, com um banco fictício: README com a visão do banco e os
 *   schemas cadastro, vistoria e auditoria em schemas/, para o time trocar pelo real;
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
const TOKEN = process.env.GITLAB_TOKEN?.trim()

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

// O dicionário nasce preenchido com um banco fictício, para mostrar como cada parte fica
// de verdade. O time troca pelos dados do banco real e apaga o que não existe.
// Arquivos iguais aos de docs/.vitepress/theme/modelos (página Banco de dados).
// Se mudar lá, atualize aqui.
const ARQUIVOS = {
  'README.md': `# Dicionário de dados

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
`,

  'schemas/cadastro.md': `# Schema \`cadastro\`

> Empresas e pessoas que os sistemas da DAFN usam em comum: as ACs e ARs, as pessoas que as representam e o vínculo entre elas.

| | |
|---|---|
| **Por que existe** | Criado em 2019, quando cada sistema mantinha a própria lista de empresas e os dados não batiam entre eles. Fica separado porque vários sistemas usam os mesmos cadastros |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) · Relatórios gerenciais (só lê) |
| **Responsável** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [\`pessoa_juridica\`](#pessoa_juridica) | Cada AC ou AR, credenciada ou em análise |
| [\`pessoa_fisica\`](#pessoa_fisica) | Cada pessoa que representa uma AC ou AR |
| [\`representante\`](#representante) | Quem representa qual empresa, em que papel e desde quando |

## Relacionamentos

\`\`\`mermaid
erDiagram
    PESSOA_JURIDICA ||--o{ PESSOA_JURIDICA : "AC à qual a AR é vinculada"
    PESSOA_JURIDICA ||--o{ REPRESENTANTE : "é representada por"
    PESSOA_FISICA ||--o{ REPRESENTANTE : "representa"
\`\`\`

## \`pessoa_juridica\`

| | |
|---|---|
| **O que é** | Uma Autoridade Certificadora (AC) ou Autoridade de Registro (AR), com a situação do credenciamento dela |
| **Por que existe** | É a lista única das empresas da ICP-Brasil acompanhadas pela DAFN. Antes, o mesmo CNPJ aparecia com nomes diferentes em cada sistema |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) · Relatórios gerenciais (só lê) |
| **Relaciona com** | \`cadastro.pessoa_juridica\` (a AC de uma AR) · \`cadastro.representante\` · \`vistoria.vistoria\` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`cnpj\` | \`char(14)\` | Não | CNPJ da empresa, só os números. Não se repete | \`00000000000000\` | Não |
| \`razao_social\` | \`varchar(200)\` | Não | Nome oficial da empresa, como está na Receita Federal | \`Certificadora Exemplo Ltda\` | Não |
| \`nome_fantasia\` | \`varchar(200)\` | Sim | Nome pelo qual a empresa é conhecida. Vazio se não tiver | \`Cert Exemplo\` | Não |
| \`tipo\` | \`varchar(2)\` | Não | Se a empresa é AC ou AR. Valores abaixo | \`AR\` | Não |
| \`ac_vinculada_id\` | \`bigint\` | Sim | A AC à qual a AR está vinculada, nesta mesma tabela. Vazio quando a empresa é uma AC | \`57\` | Não |
| \`situacao\` | \`smallint\` | Não | Em que ponto está o credenciamento. Valores abaixo | \`2\` | Não |
| \`uf\` | \`char(2)\` | Não | Estado da sede | \`DF\` | Não |
| \`municipio\` | \`varchar(100)\` | Não | Município da sede | \`Brasília\` | Não |
| \`credenciada_em\` | \`date\` | Sim | Data da publicação do credenciamento. Vazio enquanto está em análise | \`2021-08-16\` | Não |

Valores de \`tipo\`:

| Valor | Significado |
|---|---|
| \`AC\` | Autoridade Certificadora: emite os certificados digitais |
| \`AR\` | Autoridade de Registro: atende quem pede o certificado e confere os documentos, em nome de uma AC |

Valores de \`situacao\`:

| Valor | Significado |
|---|---|
| \`1\` | Em análise: pediu o credenciamento e aguarda a decisão |
| \`2\` | Credenciada: pode operar |
| \`3\` | Suspensa: não pode operar até resolver as pendências |
| \`4\` | Descredenciada: saiu da ICP-Brasil. A linha fica para o histórico |

## \`pessoa_fisica\`

| | |
|---|---|
| **O que é** | Uma pessoa que representa uma AC ou AR perante o ITI |
| **Por que existe** | As notificações e os documentos do credenciamento são enviados para uma pessoa, e não para a empresa. A mesma pessoa pode representar mais de uma empresa |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) |
| **Relaciona com** | \`cadastro.representante\` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`cpf\` | \`char(11)\` | Não | CPF da pessoa, só os números. Não se repete | \`00000000000\` | **Sim** |
| \`nome\` | \`varchar(200)\` | Não | Nome completo | \`Ana Fictícia da Silva\` | **Sim** |
| \`email\` | \`varchar(200)\` | Não | E-mail para onde vão as notificações | \`ana.ficticia@exemplo.com.br\` | **Sim** |
| \`telefone\` | \`varchar(11)\` | Sim | Telefone com DDD, só os números | \`61900000000\` | **Sim** |

## \`representante\`

| | |
|---|---|
| **O que é** | O vínculo entre uma pessoa e uma empresa: quem representa quem, em que papel e por quanto tempo |
| **Por que existe** | Os representantes mudam com o tempo. Guardar o início e o fim de cada vínculo mostra quem respondia pela empresa em cada data, o que é pedido nas vistorias |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) |
| **Relaciona com** | \`cadastro.pessoa_juridica\` · \`cadastro.pessoa_fisica\` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`pessoa_juridica_id\` | \`bigint\` | Não | A empresa representada, em \`cadastro.pessoa_juridica\` | \`318\` | Não |
| \`pessoa_fisica_id\` | \`bigint\` | Não | A pessoa que representa, em \`cadastro.pessoa_fisica\` | \`904\` | Não |
| \`papel\` | \`varchar(20)\` | Não | O que a pessoa faz pela empresa. Valores abaixo | \`RESPONSAVEL_LEGAL\` | Não |
| \`inicio\` | \`date\` | Não | Quando o vínculo começou | \`2023-02-01\` | Não |
| \`fim\` | \`date\` | Sim | Quando o vínculo terminou. Vazio enquanto a pessoa ainda representa a empresa | \`2025-06-30\` | Não |

Valores de \`papel\`:

| Valor | Significado |
|---|---|
| \`RESPONSAVEL_LEGAL\` | Responde legalmente pela empresa e assina os documentos do credenciamento. Só um ativo por empresa |
| \`CONTATO_TECNICO\` | Recebe as dúvidas técnicas e acompanha as vistorias |
`,

  'schemas/vistoria.md': `# Schema \`vistoria\`

> Vistorias às Autoridades Certificadoras (ACs) e às Autoridades de Registro (ARs), do agendamento ao resultado.

| | |
|---|---|
| **Por que existe** | Criado em 2022, quando as vistorias deixaram de ser controladas em planilha. Fica separado de \`cadastro\` porque só o processo de vistoria usa estas tabelas |
| **Quem usa** | Controle de Vistorias (lê e grava) · Relatórios gerenciais (só lê) |
| **Responsável** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [\`vistoria\`](#vistoria) | Cada vistoria a uma AC ou AR |
| [\`agendamento\`](#agendamento) | Cada data proposta para uma vistoria |

## Relacionamentos

\`\`\`mermaid
erDiagram
    PESSOA_JURIDICA ||--o{ VISTORIA : "é vistoriada em"
    VISTORIA ||--o{ AGENDAMENTO : "tem"
\`\`\`

\`pessoa_juridica\` fica no schema [\`cadastro\`](cadastro.md).

## \`vistoria\`

| | |
|---|---|
| **O que é** | Uma vistoria a uma AC ou AR: quem é vistoriado, por quê, em que situação está e qual foi o resultado |
| **Por que existe** | A Portaria ITI nº 00/0000 (fictícia) exige o registro de cada vistoria. Pedido na issue #12 |
| **Quem usa** | Controle de Vistorias (lê e grava) · Relatórios gerenciais (só lê) |
| **Relaciona com** | \`cadastro.pessoa_juridica\` (quem é vistoriado) · \`vistoria.agendamento\` (as datas) |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`pessoa_juridica_id\` | \`bigint\` | Não | A AC ou AR vistoriada, em \`cadastro.pessoa_juridica\` | \`318\` | Não |
| \`motivo\` | \`varchar(30)\` | Não | Por que a vistoria foi aberta. Valores abaixo | \`PERIODICA\` | Não |
| \`situacao\` | \`smallint\` | Não | Em que ponto a vistoria está. Valores abaixo | \`2\` | Não |
| \`responsavel_cpf\` | \`char(11)\` | Sim | CPF de quem conduz a vistoria. Vazio até alguém ser designado | \`00000000000\` | **Sim** |
| \`resultado\` | \`text\` | Sim | Conclusão escrita por quem conduziu. Vazio até a vistoria terminar | \`Sem pendências.\` | Não |

Valores de \`situacao\`:

| Valor | Significado |
|---|---|
| \`1\` | Aberta, ainda sem data |
| \`2\` | Agendada |
| \`3\` | Concluída |
| \`9\` | Cancelada |

Valores de \`motivo\`:

| Valor | Significado |
|---|---|
| \`PERIODICA\` | Vistoria de rotina, prevista no calendário |
| \`DENUNCIA\` | Aberta a partir de uma denúncia |

## \`agendamento\`

| | |
|---|---|
| **O que é** | Cada data proposta para uma vistoria. Uma vistoria pode ter várias, até uma ser confirmada |
| **Por que existe** | A AC pode recusar a data e propor outra. Guardar todas mostra quantas vezes a vistoria foi remarcada |
| **Quem usa** | Controle de Vistorias (lê e grava) |
| **Relaciona com** | \`vistoria.vistoria\` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`vistoria_id\` | \`bigint\` | Não | A vistoria, em \`vistoria.vistoria\` | \`1042\` | Não |
| \`data_proposta\` | \`date\` | Não | A data proposta | \`2026-03-10\` | Não |
| \`confirmada\` | \`boolean\` | Não | \`true\` na data que valeu. Só uma por vistoria | \`false\` | Não |
`,

  'schemas/auditoria.md': `# Schema \`auditoria\`

> Quem fez o quê e quando, em todos os schemas: cada inclusão, alteração e exclusão de linha, e cada entrada nos sistemas.

| | |
|---|---|
| **Por que existe** | Criado em 2023, por recomendação da auditoria interna (fictícia), para saber quem alterou cada dado. Fica separado para os sistemas só gravarem aqui: nenhum sistema altera nem apaga o histórico |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · Relatórios gerenciais (só lê) · CITEC, em investigação de incidente (só lê) |
| **Responsável** | João Fictício (joao.ficticio@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [\`alteracao\`](#alteracao) | Cada inclusão, alteração ou exclusão de linha, em qualquer schema |
| [\`acesso\`](#acesso) | Cada tentativa de entrar num sistema, com ou sem sucesso |

## Relacionamentos

As tabelas não têm chave estrangeira. \`alteracao\` aponta para qualquer tabela do banco pelo nome do schema, o nome da tabela e o \`id\` da linha. Assim o histórico continua lá mesmo quando a linha original é apagada.

> **Exceção às colunas que se repetem:** as duas tabelas têm \`id\` e \`criado_em\`, mas não têm \`atualizado_em\` nem \`ativo\`. Um registro de auditoria nunca muda nem é desativado.

## \`alteracao\`

| | |
|---|---|
| **O que é** | Uma mudança numa linha de qualquer tabela: o que era antes, o que ficou depois, quem fez e por qual sistema |
| **Por que existe** | Responde "quem mudou este dado, e quando?" sem depender do log de cada sistema, que é apagado depois de 90 dias |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · Relatórios gerenciais (só lê) |
| **Relaciona com** | Qualquer tabela, por \`schema_nome\`, \`tabela_nome\` e \`linha_id\` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`schema_nome\` | \`varchar(63)\` | Não | Schema da tabela alterada | \`vistoria\` | Não |
| \`tabela_nome\` | \`varchar(63)\` | Não | Tabela alterada | \`vistoria\` | Não |
| \`linha_id\` | \`bigint\` | Não | O \`id\` da linha alterada | \`1042\` | Não |
| \`acao\` | \`char(1)\` | Não | O que foi feito com a linha. Valores abaixo | \`U\` | Não |
| \`antes\` | \`jsonb\` | Sim | A linha antes da mudança, com todas as colunas. Vazio numa inclusão | \`{"situacao": 1}\` | Pode ter |
| \`depois\` | \`jsonb\` | Sim | A linha depois da mudança. Vazio numa exclusão | \`{"situacao": 2}\` | Pode ter |
| \`usuario_cpf\` | \`char(11)\` | Sim | CPF de quem fez a mudança. Vazio quando foi uma rotina automática | \`00000000000\` | **Sim** |
| \`sistema\` | \`varchar(50)\` | Não | O sistema ou a rotina que fez a mudança | \`controle-vistorias\` | Não |

Valores de \`acao\`:

| Valor | Significado |
|---|---|
| \`I\` | Inclusão: a linha foi criada |
| \`U\` | Alteração: uma ou mais colunas mudaram |
| \`D\` | Exclusão definitiva. É rara: o normal é desativar a linha com \`ativo = false\` |

\`antes\` e \`depois\` copiam a linha inteira. Se a tabela tem dado pessoal, ele aparece aqui também: trate esta tabela com o mesmo cuidado que a original.

## \`acesso\`

| | |
|---|---|
| **O que é** | Uma tentativa de entrar num sistema da DAFN, com o resultado |
| **Por que existe** | Mostra tentativas repetidas de entrada e de onde vieram. A CITEC usa nas investigações de incidente |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · CITEC (só lê) |
| **Relaciona com** | Nenhuma tabela |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| \`usuario_cpf\` | \`char(11)\` | Não | CPF de quem tentou entrar | \`00000000000\` | **Sim** |
| \`sistema\` | \`varchar(50)\` | Não | O sistema em que a pessoa tentou entrar | \`controle-vistorias\` | Não |
| \`ip\` | \`inet\` | Não | Endereço IP de onde veio a tentativa | \`10.0.0.25\` | **Sim** |
| \`sucesso\` | \`boolean\` | Não | \`true\` quando a pessoa entrou | \`false\` | Não |
| \`motivo_falha\` | \`varchar(30)\` | Sim | Por que a entrada foi recusada. Vazio quando deu certo. Valores abaixo | \`SEM_PERFIL\` | Não |

Valores de \`motivo_falha\`:

| Valor | Significado |
|---|---|
| \`SEM_PERFIL\` | A pessoa entrou pelo gov.br, mas não tem perfil no sistema |
| \`PERFIL_INATIVO\` | A pessoa tem perfil, mas ele foi desativado |
| \`NIVEL_INSUFICIENTE\` | A conta gov.br não tem o nível exigido pelo sistema |
`
}

const { values: args } = parseArgs({
  options: {
    grupo: { type: 'string', default: 'dafn' },
    avatar: { type: 'string' },
    simular: { type: 'boolean', default: false },
    ajuda: { type: 'boolean', short: 'h', default: false }
  }
})

const enc = encodeURIComponent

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
  console.log('  Adicionando o dicionário de exemplo e o modelo de merge request')
  await api('POST', `/projects/${id}/repository/commits`, {
    branch: 'producao',
    commit_message: 'docs: adiciona dicionário de exemplo e modelo de merge request',
    actions: [
      ...Object.entries(ARQUIVOS).map(([caminho, conteudo]) => ({
        // O README já existe (initialize_with_readme): é trocado. Os schemas são novos.
        action: caminho === 'README.md' ? 'update' : 'create',
        file_path: caminho,
        content: conteudo
      })),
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
  if (TOKEN?.includes('<') && !args.simular) sair('a variável GITLAB_TOKEN ainda está com o texto de exemplo. Troque pelo seu token, sem os sinais < e >.')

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

main().catch((erro) => {
  console.error(`\nErro: ${erro.message}\n`)
  process.exitCode = 1
})
