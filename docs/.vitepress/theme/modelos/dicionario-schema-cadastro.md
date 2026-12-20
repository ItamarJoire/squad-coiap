# Schema `cadastro`

> Empresas e pessoas que os sistemas da DAFN usam em comum: as ACs e ARs, as pessoas que as representam e o vínculo entre elas.

| | |
|---|---|
| **Por que existe** | Criado em 2019, quando cada sistema mantinha a própria lista de empresas e os dados não batiam entre eles. Fica separado porque vários sistemas usam os mesmos cadastros |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) · Relatórios gerenciais (só lê) |
| **Responsável** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |

## Tabelas

| Tabela | O que guarda |
|---|---|
| [`pessoa_juridica`](#pessoa_juridica) | Cada AC ou AR, credenciada ou em análise |
| [`pessoa_fisica`](#pessoa_fisica) | Cada pessoa que representa uma AC ou AR |
| [`representante`](#representante) | Quem representa qual empresa, em que papel e desde quando |

## Relacionamentos

```mermaid
erDiagram
    PESSOA_JURIDICA ||--o{ PESSOA_JURIDICA : "AC à qual a AR é vinculada"
    PESSOA_JURIDICA ||--o{ REPRESENTANTE : "é representada por"
    PESSOA_FISICA ||--o{ REPRESENTANTE : "representa"
```

## `pessoa_juridica`

| | |
|---|---|
| **O que é** | Uma Autoridade Certificadora (AC) ou Autoridade de Registro (AR), com a situação do credenciamento dela |
| **Por que existe** | É a lista única das empresas da ICP-Brasil acompanhadas pela DAFN. Antes, o mesmo CNPJ aparecia com nomes diferentes em cada sistema |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) · Relatórios gerenciais (só lê) |
| **Relaciona com** | `cadastro.pessoa_juridica` (a AC de uma AR) · `cadastro.representante` · `vistoria.vistoria` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `cnpj` | `char(14)` | Não | CNPJ da empresa, só os números. Não se repete | `00000000000000` | Não |
| `razao_social` | `varchar(200)` | Não | Nome oficial da empresa, como está na Receita Federal | `Certificadora Exemplo Ltda` | Não |
| `nome_fantasia` | `varchar(200)` | Sim | Nome pelo qual a empresa é conhecida. Vazio se não tiver | `Cert Exemplo` | Não |
| `tipo` | `varchar(2)` | Não | Se a empresa é AC ou AR. Valores abaixo | `AR` | Não |
| `ac_vinculada_id` | `bigint` | Sim | A AC à qual a AR está vinculada, nesta mesma tabela. Vazio quando a empresa é uma AC | `57` | Não |
| `situacao` | `smallint` | Não | Em que ponto está o credenciamento. Valores abaixo | `2` | Não |
| `uf` | `char(2)` | Não | Estado da sede | `DF` | Não |
| `municipio` | `varchar(100)` | Não | Município da sede | `Brasília` | Não |
| `credenciada_em` | `date` | Sim | Data da publicação do credenciamento. Vazio enquanto está em análise | `2021-08-16` | Não |

Valores de `tipo`:

| Valor | Significado |
|---|---|
| `AC` | Autoridade Certificadora: emite os certificados digitais |
| `AR` | Autoridade de Registro: atende quem pede o certificado e confere os documentos, em nome de uma AC |

Valores de `situacao`:

| Valor | Significado |
|---|---|
| `1` | Em análise: pediu o credenciamento e aguarda a decisão |
| `2` | Credenciada: pode operar |
| `3` | Suspensa: não pode operar até resolver as pendências |
| `4` | Descredenciada: saiu da ICP-Brasil. A linha fica para o histórico |

## `pessoa_fisica`

| | |
|---|---|
| **O que é** | Uma pessoa que representa uma AC ou AR perante o ITI |
| **Por que existe** | As notificações e os documentos do credenciamento são enviados para uma pessoa, e não para a empresa. A mesma pessoa pode representar mais de uma empresa |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) |
| **Relaciona com** | `cadastro.representante` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `cpf` | `char(11)` | Não | CPF da pessoa, só os números. Não se repete | `00000000000` | **Sim** |
| `nome` | `varchar(200)` | Não | Nome completo | `Ana Fictícia da Silva` | **Sim** |
| `email` | `varchar(200)` | Não | E-mail para onde vão as notificações | `ana.ficticia@exemplo.com.br` | **Sim** |
| `telefone` | `varchar(11)` | Sim | Telefone com DDD, só os números | `61900000000` | **Sim** |

## `representante`

| | |
|---|---|
| **O que é** | O vínculo entre uma pessoa e uma empresa: quem representa quem, em que papel e por quanto tempo |
| **Por que existe** | Os representantes mudam com o tempo. Guardar o início e o fim de cada vínculo mostra quem respondia pela empresa em cada data, o que é pedido nas vistorias |
| **Quem usa** | Credenciamento de ACs (lê e grava) · Controle de Vistorias (só lê) |
| **Relaciona com** | `cadastro.pessoa_juridica` · `cadastro.pessoa_fisica` |

| Coluna | Tipo | Aceita vazio? | O que significa | Exemplo | Dado pessoal? |
|---|---|---|---|---|---|
| `pessoa_juridica_id` | `bigint` | Não | A empresa representada, em `cadastro.pessoa_juridica` | `318` | Não |
| `pessoa_fisica_id` | `bigint` | Não | A pessoa que representa, em `cadastro.pessoa_fisica` | `904` | Não |
| `papel` | `varchar(20)` | Não | O que a pessoa faz pela empresa. Valores abaixo | `RESPONSAVEL_LEGAL` | Não |
| `inicio` | `date` | Não | Quando o vínculo começou | `2023-02-01` | Não |
| `fim` | `date` | Sim | Quando o vínculo terminou. Vazio enquanto a pessoa ainda representa a empresa | `2025-06-30` | Não |

Valores de `papel`:

| Valor | Significado |
|---|---|
| `RESPONSAVEL_LEGAL` | Responde legalmente pela empresa e assina os documentos do credenciamento. Só um ativo por empresa |
| `CONTATO_TECNICO` | Recebe as dúvidas técnicas e acompanha as vistorias |
