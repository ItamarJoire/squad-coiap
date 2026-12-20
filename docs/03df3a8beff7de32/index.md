---
title: Criar sistema
# Página da gestão: fora do menu, da busca e dos buscadores.
# A gestão cria e configura a estrutura de cada sistema. O time recebe tudo pronto
# e preenche os modelos, seguindo as páginas públicas de Documentação.
search: false
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
// Links em HTML não recebem o base do site sozinhos (no GitHub Pages ele é /squad-coiap/).
import { withBase } from 'vitepress'
</script>

# Criar sistema

<p class="lead">Página da gestão. A gestão cria o subgrupo e os projetos de cada sistema, já configurados. O time recebe tudo pronto e só preenche os modelos, seguindo a <a :href="withBase('/documentacao/estrutura')">Estrutura no GitLab</a>. Não compartilhe este endereço.</p>

Há dois caminhos: o [script](#criar-com-o-script), que faz tudo de uma vez, ou a [tela do GitLab](#criar-pelo-gitlab), passo a passo. Os dois chegam ao mesmo resultado.

## Padrão de nomes

| Item | Nome | Caminho (URL) | Descrição |
| --- | --- | --- | --- |
| Subgrupo | Nome do sistema: `Meu Sistema` | Em minúsculas, com hífen: `meu-sistema` | O que o sistema faz, em uma frase: `Emissão e consulta de certificados da AC Raiz` |
| Front-end | `meu-sistema-front` | Igual ao nome | `Meu Sistema - front` |
| Back-end | `meu-sistema-api` | Igual ao nome | `Meu Sistema - api` |
| Execução | `meu-sistema-execucao` | Igual ao nome | `Meu Sistema - execução local` |

A descrição dos projetos repete o título do [README](/documentacao/sistemas#modelos) de cada um.

::: tip Por que repetir o nome do sistema nos projetos?
Ao clonar, a pasta sai como `meu-sistema-api`, e não só `api`. Em merge requests, buscas e notificações o nome do projeto também aparece sozinho, sem o subgrupo.
:::

## Criar com o script

O script <a :href="withBase('/03df3a8beff7de32/criar-sistema.mjs')" download="criar-sistema.mjs" target="_self">criar-sistema.mjs</a> cria tudo de uma vez pela API do GitLab. Ele funciona em qualquer plano do GitLab.

| O que ele faz | Detalhe |
| --- | --- |
| Subgrupo | Privado, com o nome do sistema e o caminho em minúsculas, com hífen. A descrição entra se você passar `--descricao` |
| Projetos | `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao`, privados, com a descrição no [padrão de nomes](#padrao-de-nomes) |
| [README](/documentacao/sistemas#modelos) | O modelo de cada projeto, já com o nome do sistema e os links entre os projetos preenchidos |
| [Branches](#branches) | `producao` e `homologacao`, com `homologacao` como padrão e as duas protegidas |
| [Merge requests](#merge-requests) | Opções configuradas e o modelo de descrição em `.gitlab/merge_request_templates/Default.md` |
| [Tags](#tags) | `v*` protegidas: só Maintainers criam |
| [Wiki](/documentacao/sistemas#wiki) | Ligada na execução e desligada no front-end e na API. Os READMEs do front e da API já apontam para ela |
| [Avatar](#avatar) | No subgrupo e nos três projetos, se você passar `--avatar` |

Ele não altera um projeto que já existe. Se o subgrupo já existir, cria dentro dele só o projeto que falta.

Nos projetos criados pelo script, o README já vem com o nome do sistema, os links entre os projetos e a versão `v0.1.0`. O resto ainda é do sistema fictício do modelo (pessoas, IPs, variáveis, comandos e o endereço do Outline): o time troca pelos dados reais.

::: warning Mudou um modelo de README?
Os modelos ficam em `docs/.vitepress/theme/modelos` e também dentro dos scripts: os dos sistemas no `criar-sistema.mjs` e os do dicionário (visão do banco e schemas de exemplo) no `criar-dicionario.mjs`. Ao mudar um, atualize o outro.
:::

### Antes de rodar

- **Node 18 ou superior.** Confira com `node --version`.
- **Permissão para criar subgrupos** no grupo dafn.
- **Token pessoal do GitLab:** clique na sua foto › **Edit profile › Access tokens › Add new token**, marque o escopo `api` e escolha uma data de expiração próxima. Não salve o token em arquivo nem mande para ninguém.

### Rodar

Baixe o <a :href="withBase('/03df3a8beff7de32/criar-sistema.mjs')" download="criar-sistema.mjs" target="_self">script</a> e, na mesma pasta, rode primeiro com `--simular`. Esse modo só mostra o que seria feito, sem chamar o GitLab. Depois rode sem ele:

::: code-group

```powershell [PowerShell]
$env:GITLAB_TOKEN = "<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar .\avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar .\avatar.png
```

```bash [Bash]
export GITLAB_TOKEN="<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar ./avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar ./avatar.png
```

:::

| Opção | Para que serve |
| --- | --- |
| `--nome` | Nome do sistema, como aparece no GitLab. Obrigatório |
| `--caminho` | Caminho do subgrupo, se o gerado a partir do nome não servir |
| `--descricao` | Descrição do subgrupo: o que o sistema faz, em uma frase |
| `--avatar` | PNG do avatar, exportado do modelo do Figma |
| `--grupo` | Grupo onde o subgrupo é criado. Padrão: `dafn` |
| `--simular` | Só mostra o que seria feito |

Depois, siga [Entregar ao time](#entregar-ao-time).

## Criar pelo GitLab

1. No grupo **dafn**, clique em **Novo subgrupo**.
2. Preencha o nome do sistema, confira o caminho e preencha a descrição, como no [padrão de nomes](#padrao-de-nomes). Deixe a visibilidade como **Private**.
3. Dentro do subgrupo, clique em **Novo projeto › Criar projeto em branco** e crie `<sistema>-front`, com a descrição do padrão. Deixe marcado **Initialize repository with a README**.
4. Repita o passo 3 para `<sistema>-api` e `<sistema>-execucao`.
5. Em cada projeto, troque o README pelo [modelo](/documentacao/sistemas#modelos) e crie o arquivo `.gitlab/merge_request_templates/Default.md` com o [modelo de MR](#modelo-de-descricao-do-mr).
6. Coloque o mesmo [avatar](#avatar) no subgrupo e nos três projetos.
7. Configure em cada projeto as [branches](#branches), os [merge requests](#merge-requests) e as [tags](#tags).
8. Na execução, ligue a Wiki. No front-end e na API, desligue. Fica em **Settings › General › Visibility, project features, permissions › Wiki**.
9. Siga [Entregar ao time](#entregar-ao-time).

## Configurar no GitLab

Faça em cada projeto, como Maintainer. O script já faz tudo isto.

### Branches

Cada projeto tem duas branches fixas: `producao`, com o que está no ar, e `homologacao`, com o que está sendo validado. Toda mudança nasce numa branch nova, que sai de `homologacao` e volta por merge request. O fluxo completo está em [Branches](/git/branches).

1. A branch inicial do projeto (`main`) vira `producao`: em **Code › Branches**, crie `producao` a partir de `main`.
2. Crie `homologacao` a partir de `producao`.
3. Em **Settings › Repository › Branch defaults**, deixe `homologacao` como branch padrão. Assim, todo MR novo já aponta para ela.
4. Apague a `main` em **Code › Branches**. Se ela estiver protegida, tire a proteção antes, em **Settings › Repository › Protected branches**.
5. Ainda em **Protected branches**, proteja as duas:

| Branch | Allowed to merge | Allowed to push and merge |
| --- | --- | --- |
| `homologacao` | Developers + Maintainers | No one |
| `producao` | Maintainers | No one |

O responsável técnico é Maintainer. O restante do time é Developer.

### Merge requests

Em **Settings › Merge requests**:

| Opção | Valor |
| --- | --- |
| Merge method | Merge commit |
| Squash commits when merging | Encourage |
| Enable "Delete source branch" option by default | Marcado |
| All threads must be resolved | Marcado |
| Pipelines must succeed | Marcado, se o projeto tiver pipeline |

#### Modelo de descrição do MR

Salve em `.gitlab/merge_request_templates/Default.md`. Com o nome `Default.md`, o GitLab já preenche a descrição de todo MR novo.

```md
## O que muda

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
- [ ] Atualizei o `.env.example`, se criei variável
- [ ] Não há senha, token nem usuário real no código
- [ ] Descrevi acima a mudança de banco, se houver
```

### Tags

Em **Settings › Repository › Protected tags**, proteja `v*` com **Allowed to create: Maintainers**. Assim, só o responsável técnico cria tags de versão.

## Avatar

O padrão do avatar (sigla, faixa e cores de interno e externo) está em [Imagem do repositório](/design-system/imagem). O modelo fica no Figma, que é o ambiente das mídias da DAFN. Se o modelo mudar, a mudança é feita no Figma.

<LinkFigma texto="Abrir o modelo no Figma" />

### Gerar no Figma

1. No Figma, selecione o exemplo mais parecido com o sistema e duplique com <kbd>Ctrl</kbd> + <kbd>D</kbd>. A cópia já vem com a exportação configurada.
2. No painel da direita, escolha o **Tipo** (Interno ou Externo) e a quantidade de **Letras** da sigla, que ajusta o tamanho do texto. Depois digite a **Sigla**, seguindo [como a sigla é escolhida](/design-system/imagem#como-a-sigla-e-escolhida).
3. Com o avatar selecionado, clique em **Export** no painel da direita. Sai um PNG de 384 px, dentro do limite do GitLab.
4. Se a seção **Export** estiver vazia, clique em **+** e escolha **0.75x** e **PNG**.

::: warning Só troque a sigla
Não mude cores, digital, fonte nem faixa. Se a sigla não couber com até 5 letras, ajuste o modelo antes.
:::

::: info Só tem acesso de visualização?
Use o menu do arquivo › **Duplicate to your drafts** e faça os passos na sua cópia.
:::

### Colocar no GitLab

O script faz isto com `--avatar`. Pela tela:

1. Em cada projeto, vá em **Settings › General**, na seção **Project avatar**, clique em **Choose file**, escolha o PNG e clique em **Save changes**.
2. No subgrupo, faça o mesmo em **Settings › General › Group avatar**.

| Requisito | Valor |
| --- | --- |
| Arquivo | PNG exportado do modelo |
| Tamanho | 384 × 384 px (o modelo tem 512 px e exporta em 0.75x) |
| Peso máximo | 200 KiB |
| Quem pode trocar | Maintainer ou Owner do projeto |

## Sistema que já existe

Um projeto que já está direto no grupo dafn pode ser movido para o subgrupo do sistema:

1. Crie o subgrupo, como nos passos 1 e 2 de [Criar pelo GitLab](#criar-pelo-gitlab).
2. No projeto, vá em **Settings › General › Advanced › Transfer project** e escolha o subgrupo. É preciso ser Owner do projeto.
3. Se o nome não seguir o padrão, ajuste em **Settings › General**: o nome do projeto e, em **Advanced › Change path**, o caminho.
4. Passe as branches para o padrão, como em [Branches](#branches). Se o projeto tem uma branch de desenvolvimento, como `dev`, leve o que ela tem para `homologacao` por merge request antes de apagá-la.
5. Configure os [merge requests](#merge-requests) e as [tags](#tags).
6. Avise o time para atualizar cada clone local:

```sh
git remote set-url origin <novo endereço do projeto>
git fetch --prune
git switch homologacao
```

::: info Endereços antigos
O GitLab redireciona o endereço antigo para o novo, mas o redirecionamento some se outro projeto for criado com o caminho antigo. Por isso, atualize os clones e os links da documentação.
:::

## Entregar ao time

1. Adicione as pessoas como membros do **subgrupo**, não de cada projeto. O responsável técnico entra como Maintainer, o restante como Developer.
2. Avise o time que a estrutura está pronta. A partir daí, eles preenchem os READMEs e a Wiki seguindo a [Estrutura no GitLab](/documentacao/estrutura#o-que-voce-preenche).

## Dicionário de dados

O banco é um só para todos os sistemas, então o [dicionário de dados](/documentacao/banco-de-dados) tem um repositório só. Crie uma vez, não a cada sistema.

```txt
dafn/
└── banco-de-dados/              subgrupo Banco de dados
    └── dicionario-de-dados      README com a visão do banco e a pasta schemas/
```

### Com o script

O script <a :href="withBase('/03df3a8beff7de32/criar-dicionario.mjs')" download="criar-dicionario.mjs" target="_self">criar-dicionario.mjs</a> cria o subgrupo e o projeto pela API do GitLab. Ele é separado do script dos sistemas.

| O que ele faz | Detalhe |
| --- | --- |
| Subgrupo | `banco-de-dados`, privado, com o nome **Banco de dados** e a descrição `Documentação do banco da DAFN` |
| Projeto | `dicionario-de-dados`, privado, com a descrição `Dicionário de dados do banco da DAFN` |
| [Dicionário de exemplo](/documentacao/banco-de-dados#modelos) | Um banco fictício completo, igual aos modelos da documentação: o `README.md` com a visão do banco e os schemas `cadastro`, `vistoria` e `auditoria` em `schemas/`. O time troca pelos dados reais e apaga o que não existe |
| [Branches](#branches) | `producao` e `homologacao`, com `homologacao` como padrão e as duas protegidas, como nos sistemas |
| [Merge requests](#merge-requests) | As mesmas opções dos sistemas e o [modelo de descrição do dicionário](#modelo-de-descricao-do-mr-do-dicionario) |
| Wiki | Desligada: o dicionário fica nos arquivos, para toda mudança passar por merge request |
| [Avatar](#avatar) | No subgrupo e no projeto, se você passar `--avatar` |

Tags não são usadas: o dicionário não tem versão. O script não altera o projeto se ele já existir. Se só o subgrupo existir, cria o projeto dentro dele.

Os requisitos são os mesmos do script dos sistemas, em [Antes de rodar](#antes-de-rodar). Baixe o <a :href="withBase('/03df3a8beff7de32/criar-dicionario.mjs')" download="criar-dicionario.mjs" target="_self">script</a> e, na mesma pasta, rode primeiro com `--simular`. Depois rode sem ele:

::: code-group

```powershell [PowerShell]
$env:GITLAB_TOKEN = "<seu token>"
node criar-dicionario.mjs --avatar .\avatar.png --simular
node criar-dicionario.mjs --avatar .\avatar.png
```

```bash [Bash]
export GITLAB_TOKEN="<seu token>"
node criar-dicionario.mjs --avatar ./avatar.png --simular
node criar-dicionario.mjs --avatar ./avatar.png
```

:::

| Opção | Para que serve |
| --- | --- |
| `--avatar` | PNG do avatar, exportado do modelo do Figma. Opcional |
| `--grupo` | Grupo onde o subgrupo é criado. Padrão: `dafn` |
| `--simular` | Só mostra o que seria feito |

Depois, siga [Entregar o dicionário](#entregar-o-dicionario).

### Pelo GitLab

1. No grupo **dafn**, crie o subgrupo `banco-de-dados`, com o nome **Banco de dados**, a descrição `Documentação do banco da DAFN` e a visibilidade **Private**.
2. Dentro dele, crie o projeto `dicionario-de-dados`, com a descrição `Dicionário de dados do banco da DAFN`. Deixe marcado **Initialize repository with a README**.
3. Troque o README pelo [modelo da visão do banco](/documentacao/banco-de-dados#visao-do-banco).
4. Crie a pasta `schemas/` com os três [schemas de exemplo](/documentacao/banco-de-dados#schema): `cadastro.md`, `vistoria.md` e `auditoria.md`.
5. Crie o arquivo `.gitlab/merge_request_templates/Default.md` com o [modelo de descrição do dicionário](#modelo-de-descricao-do-mr-do-dicionario).
6. Configure as [branches](#branches) e os [merge requests](#merge-requests) como nos sistemas. Tags não são usadas.
7. Desligue a Wiki em **Settings › General › Visibility, project features, permissions › Wiki**.
8. Siga [Entregar o dicionário](#entregar-o-dicionario).

#### Modelo de descrição do MR do dicionário

Diferente do modelo dos sistemas: aqui não há código, tela nem `.env`.

```md
## O que muda

<!-- Schemas, tabelas ou colunas descritas ou alteradas. -->

## Por quê

<!-- Mudança no banco de dev, descrição que estava errada, item que estava "A confirmar"... -->

## Conferência

- [ ] Conferi no banco de dev que os nomes e os tipos estão como descrevi
- [ ] Atualizei a lista de schemas no README, se criei um arquivo de schema
- [ ] Não há dado real nos exemplos
```

### Entregar o dicionário

1. Adicione as pessoas como membros do subgrupo `banco-de-dados`: quem cuida do dicionário como Maintainer, o restante como Developer.
2. Avise o time que o repositório está pronto e que ele vem com um exemplo fictício. A partir daí, eles trocam o exemplo pelos schemas reais seguindo a página [Banco de dados](/documentacao/banco-de-dados#como-preencher).
