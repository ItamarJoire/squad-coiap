# Versionamento

<p class="lead">Front-end e API têm versões próprias, no formato SemVer (1.4.2). A versão é definida na promoção para homologação e vira tag quando chega em produção.</p>

## O número

```txt
1 . 4 . 2
│   │   └─ PATCH: correção
│   └───── MINOR: funcionalidade nova
└───────── MAJOR: mudança que quebra compatibilidade
```

| Parte | Sobe quando | Commits que levam a isso |
| --- | --- | --- |
| MAJOR | Algo deixa de funcionar como antes | `feat!:`, `fix!:` ou `BREAKING CHANGE:` |
| MINOR | Entra funcionalidade nova | `feat` |
| PATCH | Só correções | `fix`, `perf` |

Quando uma parte sobe, as da direita voltam a zero: de 1.4.2, uma funcionalidade nova leva a **1.5.0**.

Para decidir, olhe os [commits](./commits) desde a última tag. Vale o de maior peso:

```bash
git log v1.4.2..dev --oneline
```

### O que quebra compatibilidade

- **API:** remover ou renomear endpoint, campo ou parâmetro; tornar obrigatório um campo que era opcional; mudar o formato de uma resposta.
- **Front-end:** mudança grande para quem usa, como remover um módulo ou redesenhar o fluxo principal. Combine com o dono do produto.

### Antes da primeira produção

Enquanto o sistema não foi para produção, use `0.x.y`: comece em `0.1.0` e suba o MINOR a cada entrega. A primeira versão em produção é a **1.0.0**.

## Front-end e API separados

Cada projeto tem a própria versão e o próprio CHANGELOG. Os números não precisam bater: o front-end pode estar na 1.5.0 e a API na 2.1.0.

Quando o front-end depender de uma versão nova da API, escreva isso no CHANGELOG do front-end: `Requer API 2.1.0 ou superior.` A [Wiki](/repositorio/wiki) registra as duas na linha **Versão documentada**.

## Onde a versão aparece

| Lugar | Front-end | API |
| --- | --- | --- |
| Arquivo do projeto | `version` no `package.json` | `version` no `pom.xml` |
| Badge do [README](/repositorio/documentacao) | `badge/Versao/v1.5.0` | `badge/Versao/v2.1.0` |
| `CHANGELOG.md` | Seção da versão | Seção da versão |
| Tag no GitLab | `v1.5.0` | `v2.1.0` |

Os quatro mudam juntos, no mesmo MR.

## Passo a passo

### Na promoção para homologação

1. Defina o número olhando os commits desde a última tag.
2. Numa branch `chore/versao-1.5.0`, atualize o arquivo do projeto, o badge e o CHANGELOG:

::: code-group

```bash [Front-end]
npm version 1.5.0 --no-git-tag-version
```

```bash [API]
./mvnw versions:set -DnewVersion=1.5.0 -DgenerateBackupPoms=false
```

:::

3. Faça o commit `chore: prepara a versão 1.5.0` e abra o MR para `dev`.
4. Depois do merge, abra o MR de `dev` para `homologacao`: `Versão 1.5.0 para homologação`.

Se a homologação reprovar, corrija em `dev` com um MR de tarefa e promova de novo. A versão continua 1.5.0 até chegar em produção.

### Na ida para produção

1. Com o aceite do dono do produto, abra o MR de `homologacao` para `main`: `Versão 1.5.0 para produção`.
2. Depois do merge, crie a tag em `main`:

```bash
git switch main
git pull
git tag -a v1.5.0 -m "Versão 1.5.0"
git push origin v1.5.0
```

Ou pelo GitLab: **Code › Tags › New tag**, criada a partir de `main`.

3. Em **Deploy › Releases › New release**, escolha a tag e cole a seção da versão no CHANGELOG.

### Correção urgente

Na branch `hotfix/...`, suba só o PATCH (1.5.0 → 1.5.1) e atualize o CHANGELOG. Depois do merge em `main`, crie a tag `v1.5.1`. O resto segue a [correção urgente em produção](./branches#correcao-urgente-em-producao).

## CHANGELOG

Fica em `CHANGELOG.md`, na raiz do projeto, com a versão mais nova no topo. Escreva para quem usa o sistema, não copie as mensagens de commit.

```md
# Changelog

## [1.5.0] - 2026-12-10

Requer API 2.1.0 ou superior.

### Adicionado
- Tela de bloqueio e desbloqueio de OID (#42).

### Alterado
- A lista de pessoas físicas abre ordenada por nome.

### Corrigido
- Máscara de CPF no cadastro de pessoa física (#57).

### Removido
- Exportação em CSV da tela de OID, substituída pelo relatório.
```

Use só as seções que tiverem itens. A data é no formato `aaaa-mm-dd`.

## Como configurar no GitLab

Em **Settings › Repository › Protected tags**, proteja `v*` com **Allowed to create: Maintainers**. Assim, só o responsável técnico cria tags de versão. O [script de criação](/repositorio/estrutura#criar-com-o-script) já faz isso.

## Conferência

<Conferencia>

- O número segue os commits desde a última tag.
- Arquivo do projeto, badge, CHANGELOG e tag mostram o mesmo número.
- O CHANGELOG diz a versão mínima da API, se o front-end depender dela.
- A tag foi criada em `main`, depois do merge.
- A release no GitLab tem as notas da versão.
- A Wiki está atualizada, se a versão mudou algo descrito nela.

</Conferencia>
