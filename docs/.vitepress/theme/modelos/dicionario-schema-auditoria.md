# Schema `auditoria`

> Quem fez o quê e quando, em todos os schemas: cada inclusão, alteração e exclusão de linha, e cada entrada nos sistemas.

| | |
|---|---|
| **Por que existe** | Criado em 2023, por recomendação da auditoria interna (fictícia), para saber quem alterou cada dado. Fica separado para os sistemas só gravarem aqui: nenhum sistema altera nem apaga o histórico |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · Relatórios gerenciais (só lê) · CITEC, em investigação de incidente (só lê) |
| **Responsável** | João Fictício (joao.ficticio@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [`alteracao`](#alteracao) | Cada inclusão, alteração ou exclusão de linha, em qualquer schema |
| [`acesso`](#acesso) | Cada tentativa de entrar num sistema, com ou sem sucesso |

## Relacionamentos

As tabelas não têm chave estrangeira. `alteracao` aponta para qualquer tabela do banco pelo nome do schema, o nome da tabela e o `id` da linha. Assim o histórico continua lá mesmo quando a linha original é apagada.

> **Exceção às colunas que se repetem:** as duas tabelas têm `id` e `criado_em`, mas não têm `atualizado_em` nem `ativo`. Um registro de auditoria nunca muda nem é desativado.

## `alteracao`

| | |
|---|---|
| **O que é** | Uma mudança numa linha de qualquer tabela: o que era antes, o que ficou depois, quem fez e por qual sistema |
| **Por que existe** | Responde "quem mudou este dado, e quando?" sem depender do log de cada sistema, que é apagado depois de 90 dias |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · Relatórios gerenciais (só lê) |
| **Relaciona com** | Qualquer tabela, por `schema_nome`, `tabela_nome` e `linha_id` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `schema_nome` | `varchar(63)` | Não | Schema da tabela alterada | `vistoria` | Não |
| `tabela_nome` | `varchar(63)` | Não | Tabela alterada | `vistoria` | Não |
| `linha_id` | `bigint` | Não | O `id` da linha alterada | `1042` | Não |
| `acao` | `char(1)` | Não | O que foi feito com a linha. Valores abaixo | `U` | Não |
| `antes` | `jsonb` | Sim | A linha antes da mudança, com todas as colunas. Vazio numa inclusão | `{"situacao": 1}` | Pode ter |
| `depois` | `jsonb` | Sim | A linha depois da mudança. Vazio numa exclusão | `{"situacao": 2}` | Pode ter |
| `usuario_cpf` | `char(11)` | Sim | CPF de quem fez a mudança. Vazio quando foi uma rotina automática | `00000000000` | **Sim** |
| `sistema` | `varchar(50)` | Não | O sistema ou a rotina que fez a mudança | `controle-vistorias` | Não |

Valores de `acao`:

| Valor | Significado |
|---|---|
| `I` | Inclusão: a linha foi criada |
| `U` | Alteração: uma ou mais colunas mudaram |
| `D` | Exclusão definitiva. É rara: o normal é desativar a linha com `ativo = false` |

`antes` e `depois` copiam a linha inteira. Se a tabela tem dado pessoal, ele aparece aqui também: trate esta tabela com o mesmo cuidado que a original.

## `acesso`

| | |
|---|---|
| **O que é** | Uma tentativa de entrar num sistema da DAFN, com o resultado |
| **Por que existe** | Mostra tentativas repetidas de entrada e de onde vieram. A CITEC usa nas investigações de incidente |
| **Quem usa** | Todos os sistemas da DAFN (só gravam) · CITEC (só lê) |
| **Relaciona com** | Nenhuma tabela |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `usuario_cpf` | `char(11)` | Não | CPF de quem tentou entrar | `00000000000` | **Sim** |
| `sistema` | `varchar(50)` | Não | O sistema em que a pessoa tentou entrar | `controle-vistorias` | Não |
| `ip` | `inet` | Não | Endereço IP de onde veio a tentativa | `10.0.0.25` | **Sim** |
| `sucesso` | `boolean` | Não | `true` quando a pessoa entrou | `false` | Não |
| `motivo_falha` | `varchar(30)` | Sim | Por que a entrada foi recusada. Vazio quando deu certo. Valores abaixo | `SEM_PERFIL` | Não |

Valores de `motivo_falha`:

| Valor | Significado |
|---|---|
| `SEM_PERFIL` | A pessoa entrou pelo gov.br, mas não tem perfil no sistema |
| `PERFIL_INATIVO` | A pessoa tem perfil, mas ele foi desativado |
| `NIVEL_INSUFICIENTE` | A conta gov.br não tem o nível exigido pelo sistema |
