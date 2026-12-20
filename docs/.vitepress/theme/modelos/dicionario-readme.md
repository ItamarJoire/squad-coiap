# Dicionário de dados

> O que é cada schema, tabela e coluna do banco da DAFN, para que serve e por que existe. Comece por aqui e siga para o schema que você procura.

| | |
|---|---|
| **Banco** | `dafn` |
| **SGBD** | PostgreSQL 19.0 |
| **Quem administra** | CITEC: servidor, backup, restauração e acessos |
| **Responsável por este dicionário** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Ambientes** | dev, hmg e prd, com a mesma estrutura. O acesso é pedido à CITEC |

## Como ler

O banco se divide em schemas. Cada schema tem um arquivo na pasta `schemas/`, com as tabelas dele e as colunas de cada tabela.

```txt
banco dafn
└── schema           um arquivo em schemas/
    └── tabela       uma seção no arquivo do schema
        └── coluna   uma linha no quadro de colunas da tabela
```

## Schemas

| Schema | O que reúne | Arquivo |
|---|---|---|
| `cadastro` | Pessoas físicas e jurídicas, usadas por vários sistemas | [cadastro.md](schemas/cadastro.md) |
| `vistoria` | Vistorias às ACs e ARs, do agendamento ao resultado | [vistoria.md](schemas/vistoria.md) |
| `auditoria` | Quem fez o quê e quando, em todos os schemas | [auditoria.md](schemas/auditoria.md) |

## Colunas que se repetem

Estas colunas aparecem em quase todas as tabelas e significam sempre a mesma coisa. Nos arquivos dos schemas, elas não são descritas de novo.

| Coluna | Tipo | O que significa |
|---|---|---|
| `id` | `bigint` | Identificador da linha, gerado pelo banco |
| `criado_em` | `timestamptz` | Quando a linha foi criada |
| `atualizado_em` | `timestamptz` | Quando a linha foi alterada pela última vez |
| `ativo` | `boolean` | `false` quando a linha foi desativada. Nada é apagado de verdade |

## Padrões de nome

- Tudo em minúsculas, com `_` entre as palavras: `pessoa_juridica`.
- Tabela no singular: `vistoria`, e não `vistorias`.
- Coluna que aponta para outra tabela leva o nome dela e `_id`: `pessoa_juridica_id`.

## Como manter

- **Mudou algo no banco de dev?** Atualize o dicionário no mesmo dia, por merge request.
- **Não sabe o significado de algo?** Escreva `A confirmar` e pergunte. Não invente.
- **Nada de dado real.** Nos exemplos, use valores fictícios.
