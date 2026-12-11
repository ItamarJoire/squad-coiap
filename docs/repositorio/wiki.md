# Wiki

<p class="lead">Cada sistema tem uma Wiki: o lugar para entender como ele funciona e por quê. O README ensina a subir um projeto; a Wiki explica o negócio, a arquitetura e quem responde por cada parte.</p>

## Onde fica

- **Uma Wiki por sistema**, no projeto `<sistema>-api`. Os READMEs do front-end e da API apontam para ela.
- No GitLab, abra o projeto e vá em **Plan › Wiki**. Se o menu não aparecer, ative em **Settings › General › Visibility, project features, permissions › Wiki**.
- A primeira página deve se chamar **home**. Ela é a página de entrada.
- Enquanto couber, mantenha tudo nessa página. Se ela ficar longa demais, separe uma página por seção e deixe a **home** com o sumário.

::: tip Diagramas em Mermaid
O GitLab desenha os blocos `mermaid` direto na Wiki. Assim, o diagrama é texto: dá para alterar sem ferramenta de desenho e ver o que mudou no histórico.
:::

## O que vai em cada seção

| Seção | Pergunta que responde |
| --- | --- |
| 1. Comece por aqui | Por onde uma pessoa nova começa a ler? |
| 2. Contexto de negócio | Que problema o sistema resolve, quem usa, quais normas ele segue e quais estados o objeto principal percorre? |
| 3. Glossário | O que significa cada termo do negócio? |
| 4. Arquitetura (C4) | Quais são as peças, como conversam e onde rodam? |
| 5. Pessoas e responsabilidades | A quem perguntar sobre cada assunto? |
| 6. Histórico desta página | O que mudou na Wiki, quando e por quem? |

## Arquitetura no modelo C4

O [modelo C4](https://c4model.com) mostra o sistema em níveis de zoom. Faça pelo menos os níveis 1 e 2. O nível 3 vale para a API ou para o container com mais lógica.

| Nível | Mostra | Exemplo de elemento |
| --- | --- | --- |
| 1. Contexto | O sistema, quem usa e os sistemas com que ele conversa | Login Universal, SEI |
| 2. Containers | As peças que rodam ou guardam dados separadamente | Aplicação web, API, banco |
| 3. Componentes | Como um container se organiza por dentro | Controllers, services, rotina agendada |
| Implantação | Onde cada container roda | Host Docker, servidor de banco |

Use as mesmas cores em todos os sistemas. Os modelos abaixo já trazem essas cores:

| Elemento | Cor |
| --- | --- |
| Pessoa | `#08427b` |
| Nosso sistema | `#1168bd` |
| Container | `#438dd5` |
| Componente | `#85bbf0` |
| Externo (fora do controle do time) | `#999999` |

## Modelo

Copie o modelo para a página **home** e troque o que estiver entre `< >`. Nos diagramas, os campos para trocar estão entre `[ ]`, porque o Mermaid esconde o que está entre `< >`.

````md
# <Nome do sistema> (<SIGLA>): Wiki

> Tudo o que uma pessoa nova no time precisa para entender, alterar e operar o <Nome do sistema>. Para subir o ambiente, comece pelos READMEs do [front-end](<link>) e da [API](<link>).

| | |
|---|---|
| **Versão documentada** | Front-end v<x.y.z> · API v<x.y.z> |
| **Responsável técnico** | <Nome> (<e-mail>) |
| **Dono do produto** | <Nome> (<e-mail>) |

---

## Sumário

1. [Comece por aqui](#1-comece-por-aqui)
2. [Contexto de negócio](#2-contexto-de-negócio)
   - [2.1 Por que o sistema existe](#21-por-que-o-sistema-existe)
   - [2.2 Perfis de acesso](#22-perfis-de-acesso)
   - [2.3 Base normativa](#23-base-normativa)
   - [2.4 Ciclo de vida do objeto principal](#24-ciclo-de-vida-do-objeto-principal)
3. [Glossário](#3-glossário)
4. [Arquitetura (C4)](#4-arquitetura-c4)
   - [4.1 Como ler os diagramas](#41-como-ler-os-diagramas)
   - [4.2 Nível 1: Contexto](#42-nível-1-contexto)
   - [4.3 Nível 2: Containers](#43-nível-2-containers)
   - [4.4 Nível 3: Componentes](#44-nível-3-componentes)
   - [4.5 Fluxos principais](#45-fluxos-principais)
   - [4.6 Implantação](#46-implantação)
5. [Pessoas e responsabilidades](#5-pessoas-e-responsabilidades)
6. [Histórico desta página](#6-histórico-desta-página)

---

## 1. Comece por aqui

Não leia a Wiki inteira no primeiro dia. Siga esta ordem; o resto é material de consulta.

| Ordem | O que ler | Por quê |
|:---:|---|---|
| 1 | READMEs do [front-end](<link>) e da [API](<link>) | Subir o ambiente e ver o sistema funcionando |
| 2 | [Contexto de negócio](#2-contexto-de-negócio) | Entender o problema antes do código |
| 3 | [Glossário](#3-glossário) | Falar a mesma língua do time e da área de negócio |
| 4 | [Arquitetura, níveis 1 a 3](#42-nível-1-contexto) | Ter o mapa do sistema |
| 5 | [Fluxos principais](#45-fluxos-principais) | <Ex.: entender a autenticação e a rotina agendada> |
| 6 | [Pessoas e responsabilidades](#5-pessoas-e-responsabilidades) | Saber a quem perguntar |

---

## 2. Contexto de negócio

### 2.1 Por que o sistema existe

<!-- 1 parágrafo: dor antes do sistema → o que ele resolve → quem ganha com isso. -->
<Parágrafo.>

**Área de negócio demandante:** DAFN/<coordenação>

**Processos atendidos:** <lista curta>

**Módulos:**

| Rota | Nome na tela | O que faz |
|---|---|---|
| `/` | <Nome> | Página inicial |
| `/<rota>` | <Nome> | <O que faz> |

### 2.2 Perfis de acesso

| Perfil | O que faz no sistema |
|---|---|
| <Perfil> | <O que pode ver e alterar> |

### 2.3 Base normativa

Toda regra de negócio relevante deve ter origem rastreável.

| Normativo | Tema | Onde impacta no sistema |
|---|---|---|
| MP nº 2.200-2/2001 | Institui a ICP-Brasil | Contexto geral |
| Lei nº 13.709/2018 (LGPD) | Tratamento de dados pessoais | <Quais dados pessoais o sistema trata> |

### 2.4 Ciclo de vida do objeto principal

<!-- Quase todo sistema gira em torno de um objeto com estados (auditoria, pedido, ocorrência...). Desenhe esse ciclo: é o diagrama que mais tira dúvidas. -->

```mermaid
stateDiagram-v2
    state "1. [Estado inicial]" as inicio
    state "2. [Estado intermediário]" as meio
    state "3. [Estado final]" as fim

    [*] --> inicio : [o que dispara]
    inicio --> meio : [o que acontece]
    meio --> meio : [o que se repete]
    meio --> fim : [o que encerra]
    fim --> [*] : [o que acontece com o histórico]
```

---

## 3. Glossário

Linguagem ubíqua (DDD): use os mesmos termos no código, nas telas, nas issues e nas conversas com a área de negócio.

<!-- Mantenha os termos gerais e acrescente os do sistema. -->

| Termo | Significado |
|---|---|
| ICP-Brasil | Infraestrutura de Chaves Públicas Brasileira, instituída pela MP nº 2.200-2/2001. Cadeia hierárquica de confiança para certificação digital. |
| ITI | Instituto Nacional de Tecnologia da Informação. Autarquia federal que atua como AC Raiz da ICP-Brasil e credencia, audita e fiscaliza as entidades da cadeia. |
| AC Raiz | Primeira autoridade da cadeia de certificação da ICP-Brasil, exercida pelo ITI. |
| AC | Autoridade Certificadora. Emite, distribui, renova, revoga e gerencia certificados digitais. |
| AR | Autoridade de Registro. Vinculada a uma AC, faz o atendimento, a identificação e o cadastro do titular do certificado. |
| ACT | Autoridade de Carimbo do Tempo. |
| PSS | Prestador de Serviço de Suporte. Presta serviços de infraestrutura ou operação às ACs e ARs. |
| Entidade credenciada | Qualquer entidade autorizada pelo ITI a operar na ICP-Brasil (AC, AR, ACT, PSS e outras). |
| DOC-ICP | Família de documentos normativos da ICP-Brasil. |
| SEI | Sistema Eletrônico de Informações, usado para processos administrativos. |
| DAFN | Diretoria de Auditoria, Fiscalização e Normatização. |
| COIAP | Coordenação de Inteligência e Análise Preditiva. |
| <Termo do sistema> | <Significado> |

---

## 4. Arquitetura (C4)

Usamos o [modelo C4](https://c4model.com): níveis de zoom sobre o mesmo sistema, do mais amplo (quem usa) ao mais detalhado (componentes).

### 4.1 Como ler os diagramas

| Elemento | O que é | Exemplo |
|---|---|---|
| Pessoa | Um papel humano que usa o sistema | Auditor |
| Sistema de software | Algo que entrega valor e tem um dono; o nosso ou um externo | Login Universal, SEI |
| Container | **Algo que executa ou guarda dados de forma independente**: aplicação web, API, banco, job. Não é o mesmo que container Docker. | API, PostgreSQL |
| Componente | Agrupamento de código dentro de um container, com uma responsabilidade clara | Rotina agendada |
| Relação | Seta com verbo e protocolo | "Consulta processos [REST/HTTPS]" |

Elementos em **cinza** são externos: não estão sob controle do time.

### 4.2 Nível 1: Contexto

**Pergunta que responde:** quem usa o sistema e com quais outros sistemas ele conversa?

```mermaid
graph TB
    usuario(["[Perfil]<br/>[O que faz no sistema]"])

    subgraph iti["ITI - rede interna"]
        app["[SIGLA]<br/>[Nome do sistema]"]
        login["Login Universal<br/>Autenticação de servidores do ITI"]
        ext1["[Sistema externo]<br/>[Para que serve]"]
    end

    usuario -->|"[Verbo]<br/>HTTPS"| app
    app -->|"Valida o token do usuário<br/>REST"| login
    app -->|"[Verbo]<br/>[Protocolo]"| ext1

    classDef pessoa fill:#08427b,stroke:#052e56,color:#ffffff
    classDef sistema fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef externo fill:#999999,stroke:#6b6b6b,color:#ffffff
    class usuario pessoa
    class app sistema
    class login,ext1 externo
```

### 4.3 Nível 2: Containers

**Pergunta que responde:** quais peças implantáveis compõem o sistema e como elas se comunicam?

```mermaid
graph TB
    usuario(["[Perfil]"])

    subgraph sis["[SIGLA]"]
        spa["Aplicação web<br/>React + TypeScript + Vite<br/>Nginx em produção<br/>projeto [sistema]-front"]
        api["API<br/>Spring Boot + Java<br/>projeto [sistema]-api"]
        db[("Banco de dados<br/>PostgreSQL<br/>[schemas]")]
    end

    login["Login Universal"]
    ext1["[Sistema externo]"]

    usuario -->|"Usa<br/>HTTPS"| spa
    spa -->|"Chama<br/>JSON/HTTPS"| api
    api -->|"Valida token<br/>REST"| login
    api -->|"Lê e grava<br/>JDBC"| db
    api -->|"[Verbo]<br/>[Protocolo]"| ext1

    classDef pessoa fill:#08427b,stroke:#052e56,color:#ffffff
    classDef container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef externo fill:#999999,stroke:#6b6b6b,color:#ffffff
    class usuario pessoa
    class spa,api,db container
    class login,ext1 externo
```

### 4.4 Nível 3: Componentes

**Pergunta que responde:** como a API está organizada por dentro?

```mermaid
graph TB
    spa["Aplicação web"]

    subgraph apiBoundary["API"]
        rest["Controllers REST<br/>[quantidade]"]
        auth["Autenticação<br/>[classes principais]"]
        dominio["Services de domínio<br/>[quantidade]"]
        repo["Repositórios<br/>Spring Data JPA"]
        integ["Integrações<br/>[clientes de APIs externas]"]
        job["Rotina agendada<br/>[quando roda]"]
    end

    db[("PostgreSQL")]
    login["Login Universal"]
    ext1["[Sistema externo]"]

    spa -->|"Chama<br/>JSON/HTTPS"| rest
    spa -->|"Envia o token"| auth
    auth -->|"Valida token"| login
    rest -->|"Delega"| dominio
    dominio -->|"Persiste"| repo
    job -->|"Dispara"| dominio
    dominio -->|"Consulta"| integ
    repo -->|"JDBC"| db
    integ -->|"[Protocolo]"| ext1

    classDef componente fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef externo fill:#999999,stroke:#6b6b6b,color:#ffffff
    class rest,auth,dominio,repo,integ,job componente
    class spa,db container
    class login,ext1 externo
```

### 4.5 Fluxos principais

<!-- De 2 a 4 fluxos que mais geram dúvida: autenticação, o fluxo de negócio principal, rotinas agendadas e integrações. -->

**Autenticação via Login Universal**

<!-- Confira com a implementação do sistema. Sistema externo: troque o Login Universal pelo gov.br. -->

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant W as Aplicação web
    participant L as Login Universal
    participant A as API

    U->>W: Acessa o sistema
    W->>L: Redireciona para o login
    L-->>W: Volta com o token do usuário
    W->>A: Envia o token
    A->>L: Valida o token
    L-->>A: Token válido e dados do usuário
    A-->>W: Cria a sessão
    W-->>U: Mostra a página inicial
```

**[Fluxo de negócio principal]**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant W as Aplicação web
    participant A as API
    participant D as PostgreSQL

    U->>W: [Ação na tela]
    W->>A: [Método] /api/[recurso]
    A->>A: Valida perfil e regras de negócio
    A->>D: [O que grava ou consulta]
    D-->>A: OK
    A-->>W: [Resposta]
    W-->>U: [O que a tela mostra]
```

### 4.6 Implantação

**Pergunta que responde:** onde cada container roda em produção?

```mermaid
graph TB
    subgraph rede["Rede interna do ITI"]
        subgraph host["Host Docker"]
            subgraph cf["compose [sistema]-front"]
                spa["[sistema]_frontend<br/>Nginx + build React<br/>publica [porta] para 80"]
            end
            subgraph cb["compose [sistema]-api"]
                api["[sistema]_backend<br/>publica [porta] para 8080"]
            end
        end
        subgraph dbsrv["Servidor de banco - fora do compose"]
            db[("PostgreSQL")]
        end
    end

    spa -->|"Chama<br/>HTTPS"| api
    api -->|"JDBC"| db

    classDef container fill:#438dd5,stroke:#2e6295,color:#ffffff
    class spa,api,db container
```

---

## 5. Pessoas e responsabilidades

| Papel | Pessoa | Procure para |
|---|---|---|
| Dono do produto | <Nome><br><e-mail> | Prioridades, regras de negócio, aceite |
| Responsável técnico | <Nome><br><e-mail> | Arquitetura, decisões técnicas |
| Infraestrutura | CITEC | Ambientes, deploy, rede, backup |
| Banco de dados | CITEC | Desempenho, acessos, restauração |

---

## 6. Histórico desta página

| Data | Versão documentada | O que mudou | Quem |
|---|---|---|---|
| <aaaa-mm-dd> | Front-end v<x.y.z> · API v<x.y.z> | Primeira versão | <Nome> |
````

## Regras

- **Nada de segredo.** Senha, token e usuário real não entram na Wiki.
- **Regra com origem.** Toda regra de negócio relevante aponta para o normativo ou para a decisão que a criou.
- **Diagrama confere com o código.** Se um fluxo foi copiado de outro sistema, refaça com o que este sistema faz de verdade.
- **Versão em dia.** Quando uma [versão](/git/versionamento) nova chegar em produção e mudar algo descrito aqui, atualize a Wiki, a linha **Versão documentada** e o histórico.
- **Mesmos termos.** Os termos do glossário são os mesmos usados no código e nas telas.

## Conferência

<Conferencia>

- A Wiki está no projeto `<sistema>-api`, na página **home**.
- Os READMEs do front-end e da API apontam para ela.
- Tem contexto de negócio, perfis de acesso, glossário e pelo menos os níveis 1 e 2 do C4.
- Os diagramas usam as cores padrão e os externos estão em cinza.
- Os fluxos descrevem o que este sistema faz, e não outro.
- A versão documentada e o histórico estão atualizados.

</Conferencia>
