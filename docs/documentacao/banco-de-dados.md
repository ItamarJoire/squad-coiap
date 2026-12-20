# Banco de dados

<p class="lead">A DAFN tem um banco só, com vários schemas. O dicionário de dados explica o que é cada schema, tabela e coluna, para que serve e por que existe. Ele descreve o banco, e não os sistemas: um sistema aparece só como "quem usa".</p>

## Onde fica

O dicionário tem um repositório próprio, separado dos sistemas:

```txt
dafn/
└── banco-de-dados/                   subgrupo
    └── dicionario-de-dados           projeto
        ├── README.md                 o banco: o que é, quem administra e a lista de schemas
        └── schemas/
            ├── cadastro.md           um arquivo por schema, com as tabelas e as colunas
            ├── vistoria.md
            └── ...
```

- **Separado dos sistemas** porque o mesmo schema pode servir a vários sistemas, e as tabelas continuam lá quando um sistema muda ou sai do ar.
- **Num repositório**, e não numa Wiki, para toda mudança passar por merge request e ter revisão.
- **Um arquivo por schema** para cada arquivo ter um tamanho que dá para ler, e para quem procura uma tabela saber onde ela está.

## O que descrever

O dicionário segue a divisão do próprio banco: banco › schema › tabela › coluna.

| Nível | Onde fica | O que descrever |
| --- | --- | --- |
| Banco | `README.md` | Para que serve, quem administra, os ambientes, a lista de schemas, as colunas que se repetem e os padrões de nome |
| Schema | `schemas/<schema>.md`, no topo | O que reúne, **por que existe** separado dos outros, quem usa e quem responde por ele |
| Tabela | Uma seção no arquivo do schema | O que é, **por que existe**, quem usa e com quais tabelas se relaciona |
| Coluna | Uma linha no quadro da tabela | Tipo, se aceita vazio, o que significa, um exemplo e se é dado pessoal |
| Valores codificados | Logo abaixo do quadro da tabela | O que cada código significa, como `situacao = 3` |

::: tip O que só o time sabe
Nome, tipo e tamanho de uma coluna qualquer pessoa vê no banco. O que vale ouro no dicionário é o que não está lá: **por que** a tabela existe, o que cada código significa e quais colunas guardam dado pessoal. Capriche nessas partes.
:::

### Por que existe

Responda em uma ou duas frases, com a origem sempre que souber:

- A demanda ou o normativo que pediu: `A Portaria ITI nº 00/0000 exige o registro de cada vistoria`.
- Quando foi criada e o que havia antes: `Criado em 2022, quando as vistorias saíram da planilha`.
- A issue ou o processo, se houver: `Pedido na issue #12`.

Não sabe? Escreva `A confirmar` e pergunte a quem conhece. Uma lacuna marcada é melhor que uma explicação inventada.

### Quem usa

Liste os sistemas e rotinas que leem ou gravam no schema ou na tabela, e como: `Controle de Vistorias (lê e grava) · Relatórios gerenciais (só lê)`. Antes de mudar uma tabela, é aqui que se descobre quem pode ser afetado.

### Dado pessoal

Marque **Sim** nas colunas que identificam uma pessoa ou dizem algo sobre ela: CPF, nome, e-mail, telefone, endereço, data de nascimento. Isso mostra onde estão os dados protegidos pela LGPD.

## Modelos

O repositório já nasce com um dicionário de exemplo completo: a visão do banco e três schemas, `cadastro`, `vistoria` e `auditoria`, com tabelas, colunas, códigos e relacionamentos. O banco é fictício, mas cada parte está preenchida como deve ficar de verdade. Os mesmos arquivos estão abaixo.

Na aba **Editar**, troque os dados do exemplo pelos do banco. Confira na **Pré-visualização**, clique em **Copiar** e cole no arquivo do repositório. A edição fica salva só no seu navegador.

### Visão do banco

O `README.md` do repositório. Preencha uma vez e atualize quando entrar ou sair um schema.

<EditorModelo modelo="dicionario-readme" arquivo="README.md" />

### Schema

Um arquivo por schema, em `schemas/`, com o nome do schema: `schemas/vistoria.md`. Cada exemplo mostra um caso diferente:

| Exemplo | O que mostra |
| --- | --- |
| `vistoria` | O caso comum: tabelas ligadas entre si e a outro schema, com valores codificados |
| `cadastro` | Tabela que aponta para ela mesma, colunas com dado pessoal e um vínculo com início e fim |
| `auditoria` | Tabelas sem chave estrangeira e uma exceção às colunas que se repetem |

<EditorModelo modelo="dicionario-schema-vistoria" arquivo="vistoria.md" />

::: details Exemplo: schema cadastro

<EditorModelo modelo="dicionario-schema-cadastro" arquivo="cadastro.md" />

:::

::: details Exemplo: schema auditoria

<EditorModelo modelo="dicionario-schema-auditoria" arquivo="auditoria.md" />

:::

## Como preencher

1. Clone o repositório e crie uma branch para o schema:

```bash
git clone <endereço do dicionario-de-dados>
cd dicionario-de-dados
git switch -c docs/schema-vistoria
```

2. Crie `schemas/<schema>.md` a partir do [modelo de schema](#schema). Se o schema real tem o mesmo nome de um exemplo, troque o conteúdo do arquivo de exemplo.
3. Comece pelas tabelas mais usadas pelo time. As outras podem entrar em outros merge requests.
4. Acrescente o schema no quadro **Schemas** do `README.md`.
5. Apague os schemas de exemplo que não existem no banco real e tire-os do quadro **Schemas**. Troque também os dados fictícios do `README.md`, como o responsável pelo dicionário.
6. Faça o commit, envie a branch e abra o merge request, como em [Branches](/git/branches#passo-a-passo).

Um schema por merge request: assim a revisão fica pequena e quem revisa consegue conferir com calma.

## Regras

- **Escreva para quem não conhece o negócio.** Em vez de `flag de status`, diga o que a coluna conta sobre a vistoria.
- **Colunas que se repetem ficam no `README.md`.** `id`, `criado_em` e outras iguais em todas as tabelas não são descritas de novo em cada uma.
- **Nada de dado real.** Exemplos com CPF, nome ou e-mail de verdade não entram, nem mascarados.
- **Nada de exemplo esquecido.** O dicionário de exemplo é fictício. Um schema que não existe no banco real confunde quem lê: apague assim que o primeiro schema real entrar.
- **Mudou no banco, muda no dicionário.** Mudou tabela, coluna ou código no banco de dev? Atualize o dicionário no mesmo dia, por merge request.
- **Mesmos termos do negócio.** Os termos usados aqui são os do glossário da [Wiki](/documentacao/sistemas#wiki) do sistema.
