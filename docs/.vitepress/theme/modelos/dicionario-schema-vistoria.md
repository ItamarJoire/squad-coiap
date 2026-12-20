# Schema `vistoria`

> Vistorias às Autoridades Certificadoras (ACs) e às Autoridades de Registro (ARs), do agendamento ao resultado.

| | |
|---|---|
| **Por que existe** | Criado em 2022, quando as vistorias deixaram de ser controladas em planilha. Fica separado de `cadastro` porque só o processo de vistoria usa estas tabelas |
| **Quem usa** | Controle de Vistorias (lê e grava) · Relatórios gerenciais (só lê) |
| **Responsável** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [`vistoria`](#vistoria) | Cada vistoria a uma AC ou AR |
| [`agendamento`](#agendamento) | Cada data proposta para uma vistoria |

## Relacionamentos

```mermaid
erDiagram
    PESSOA_JURIDICA ||--o{ VISTORIA : "é vistoriada em"
    VISTORIA ||--o{ AGENDAMENTO : "tem"
```

`pessoa_juridica` fica no schema [`cadastro`](cadastro.md).

## `vistoria`

| | |
|---|---|
| **O que é** | Uma vistoria a uma AC ou AR: quem é vistoriado, por quê, em que situação está e qual foi o resultado |
| **Por que existe** | A Portaria ITI nº 00/0000 (fictícia) exige o registro de cada vistoria. Pedido na issue #12 |
| **Quem usa** | Controle de Vistorias (lê e grava) · Relatórios gerenciais (só lê) |
| **Relaciona com** | `cadastro.pessoa_juridica` (quem é vistoriado) · `vistoria.agendamento` (as datas) |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `pessoa_juridica_id` | `bigint` | Não | A AC ou AR vistoriada, em `cadastro.pessoa_juridica` | `318` | Não |
| `motivo` | `varchar(30)` | Não | Por que a vistoria foi aberta. Valores abaixo | `PERIODICA` | Não |
| `situacao` | `smallint` | Não | Em que ponto a vistoria está. Valores abaixo | `2` | Não |
| `responsavel_cpf` | `char(11)` | Sim | CPF de quem conduz a vistoria. Vazio até alguém ser designado | `00000000000` | **Sim** |
| `resultado` | `text` | Sim | Conclusão escrita por quem conduziu. Vazio até a vistoria terminar | `Sem pendências.` | Não |

Valores de `situacao`:

| Valor | Significado |
|---|---|
| `1` | Aberta, ainda sem data |
| `2` | Agendada |
| `3` | Concluída |
| `9` | Cancelada |

Valores de `motivo`:

| Valor | Significado |
|---|---|
| `PERIODICA` | Vistoria de rotina, prevista no calendário |
| `DENUNCIA` | Aberta a partir de uma denúncia |

## `agendamento`

| | |
|---|---|
| **O que é** | Cada data proposta para uma vistoria. Uma vistoria pode ter várias, até uma ser confirmada |
| **Por que existe** | A AC pode recusar a data e propor outra. Guardar todas mostra quantas vezes a vistoria foi remarcada |
| **Quem usa** | Controle de Vistorias (lê e grava) |
| **Relaciona com** | `vistoria.vistoria` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `vistoria_id` | `bigint` | Não | A vistoria, em `vistoria.vistoria` | `1042` | Não |
| `data_proposta` | `date` | Não | A data proposta | `2026-03-10` | Não |
| `confirmada` | `boolean` | Não | `true` na data que valeu. Só uma por vistoria | `false` | Não |
