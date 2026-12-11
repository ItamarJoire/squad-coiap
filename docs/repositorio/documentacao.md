# Documentação

<p class="lead">Cada projeto tem o próprio README: um no front-end e outro na API. Ele responde uma pergunta só: como subir e alterar este projeto. O contexto do sistema fica na Wiki.</p>

## README ou Wiki?

| | README | Wiki |
| --- | --- | --- |
| Pergunta que responde | Como subo e altero este projeto? | Como o sistema funciona e por quê? |
| Onde fica | Na raiz de cada projeto: `<sistema>-front` e `<sistema>-api` | Uma por sistema, no projeto `<sistema>-api` |
| O que tem | Responsáveis, stack, setup, variáveis e pastas | Negócio, glossário, arquitetura C4, fluxos e pessoas |
| Quem lê | Quem vai rodar o projeto pela primeira vez | Quem vai entender ou mudar uma regra |

Para montar a Wiki, veja o [modelo da Wiki](./wiki).

::: tip Não repita a Wiki no README
Problema que o sistema resolve, funcionalidades, perfis de acesso e diagramas ficam só na Wiki. O README tem um parágrafo de visão geral e o link para ela. Assim, o front-end e a API não ficam com duas versões diferentes do mesmo texto.
:::

## O que muda entre front-end e API

As seções são as mesmas nos dois. O que muda é o conteúdo:

| Seção | Front-end | API |
| --- | --- | --- |
| Título | `Nome (SIGLA): front-end` | `Nome (SIGLA): API` |
| Link na tabela do topo | Para o projeto da API | Para o projeto do front-end |
| Stack | React, TypeScript, Vite, Nginx | Java, Spring Boot, Maven, PostgreSQL |
| Variáveis | `VITE_*`, gravadas no build | Lidas quando o container sobe |
| Dependências externas | Login e URL da API | Banco, Login Universal, e-mail e outras APIs |
| Verificar | Abrir no navegador e cair no login | Chamar `/api/versao` |
| Estrutura de pastas | `src/` com `components`, `pages`, `routes`... | `src/main/java` e `src/main/resources` |

## Modelos

Copie o modelo do seu projeto, salve como `README.md` na raiz e troque tudo o que está entre `< >`. Apague as linhas que não se aplicam.

::: tip Projeto criado pelo script
O [script de criação](./estrutura#criar-com-o-script) já coloca este README nos dois projetos, com o nome do sistema e os links preenchidos. Falta completar o que ainda está entre `< >`. Se mudar um modelo aqui, atualize também o script.
:::

::: code-group

````md [Front-end]
# <Nome do sistema> (<SIGLA>): front-end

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
| Git | 2.40 | `git --version` |
| Docker | 24 | `docker --version` |
| Docker Compose | v2 | `docker compose version` |

**Acessos necessários antes de começar:**

- VPN / rede interna do ITI.
- Perfil no Login Universal: peça a alguém com perfil Admin.
- A API do sistema rodando no ambiente: veja o [README da API](<link da api>).

### Ambientes

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| **Branch** | `dev` | `homologacao` | `main` |
| **Front-end** | `<url>` | `<url>` | `<url>` |
| **API usada** | `<url>/api` | `<url>/api` | `<url>/api` |
| **Login** | `<url>` | `<url>` | `<url>` |

#### Passo 1 - Clonar a branch do ambiente

```bash
git clone -b <BRANCH> https://git.iti.gov.br/dafn/<sistema>/<sistema>-front.git
cd <sistema>-front
```

#### Passo 2 - Configurar o `.env`

Copie o `.env.example` para `.env` e preencha:

```dotenv
VITE_BACKEND=<url da api>/api
VITE_LOGIN_URL=<url do front do login>
```

| Variável | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| `VITE_BACKEND` | `<url>` | `<url>` | `<url>` |
| `VITE_LOGIN_URL` | `<url>` | `<url>` | `<url>` |

> 🛑 As variáveis `VITE_*` são gravadas **no build**, não lidas quando o container sobe. Para trocar um valor, **reconstrua** a imagem (`--build`). Mudar o `.env` depois do build não tem efeito.

#### Passo 3 - Subir o container

```bash
docker compose up -d --build
```

#### Passo 4 - Verificar

```bash
docker compose ps        # container em "running"
docker compose logs -f   # acompanhe o boot
```

Abra `<url do front-end>` no navegador: a aplicação deve redirecionar para o login do ambiente.

---

## Estrutura de pastas

<!-- Só os 2 primeiros níveis. Explique o que NÃO é óbvio. -->

```text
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
```

## Documentação complementar

| Documento | Onde |
|---|---|
| Wiki do sistema (negócio, arquitetura, fluxos) | [Wiki](<link da wiki>) |
| README da API | [<sistema>-api](<link da api>) |

## Suporte

- **Dúvidas técnicas:** <Nome> (<e-mail>)

<sub>Uso interno do ITI.</sub>
````

````md [API]
# <Nome do sistema> (<SIGLA>): API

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
| Maven (wrapper `./mvnw`) | <versão> |
| PostgreSQL | <versão> |

---

## Setup rápido

### Pré-requisitos

| Ferramenta | Versão mínima | Verificar com |
|---|---|---|
| Git | 2.40 | `git --version` |
| Docker | 24 | `docker --version` |
| Docker Compose | v2 | `docker compose version` |
| Java | <versão> | `java -version` |

**Acessos necessários antes de começar:**

- VPN / rede interna do ITI.
- Usuário no banco do ambiente: peça ao responsável técnico.
- <Outros acessos: API externa, servidor de e-mail...>

<!-- Se o banco não sobe pelo compose, diga isso aqui. -->
O banco de dados **não sobe pelo compose**: é externo e já existe em cada ambiente.

### Ambientes

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| **Branch** | `dev` | `homologacao` | `main` |
| **API** | `<url>/api` | `<url>/api` | `<url>/api` |
| **Front-end liberado no CORS** | `<url>` | `<url>` | `<url>` |

#### Passo 1 - Clonar a branch do ambiente

```bash
git clone -b <BRANCH> https://git.iti.gov.br/dafn/<sistema>/<sistema>-api.git
cd <sistema>-api
```

#### Passo 2 - Preparar o host

<!-- Pastas montadas como volume, certificados etc. Apague se não houver. -->

```bash
sudo mkdir -p <pasta no host>
```

Crie a pasta **antes** de subir o container. Se o Docker criar sozinho, ela nasce com dono `root` e a aplicação não consegue gravar.

#### Passo 3 - Configurar o `.env`

Copie o `.env.example` para `.env` e preencha. Os valores de cada variável estão em [Variáveis de ambiente](#variáveis-de-ambiente).

#### Passo 4 - Subir o container

```bash
docker compose up -d --build
```

O build compila o projeto dentro da imagem (`./mvnw package -DskipTests`). A primeira vez baixa as dependências do Maven e leva alguns minutos.

#### Passo 5 - Verificar

```bash
docker compose ps                  # container em "running"
curl <url da api>/api/versao       # deve responder a versão
docker compose logs -f             # acompanhe o boot
```

---

## Variáveis de ambiente

<!-- Senhas e tokens NUNCA entram aqui. Diga onde conseguir o valor. -->

```dotenv
# Banco - formato host:porta/banco (sem "jdbc:" nem "http://")
DATABASE_URL=<host>:5432/<banco>
DATABASE_USER=<usuário>
DATABASE_PASSWORD=<senha>

# Origem liberada no CORS: a URL do front-end deste sistema
IP_FRONTEND=<url do front-end>

# Back-end do Login Universal, para validar o token
BACKEND_LOGIN_UNIVERSAL=<url>
```

| Variável | Para que serve | Desenvolvimento | Homologação | Produção |
|---|---|---|---|---|
| `DATABASE_URL` | Endereço do banco | `<host>:5432/<banco>` | `<...>` | `<...>` |
| `DATABASE_USER` | Usuário do banco | Peça ao responsável técnico | | |
| `DATABASE_PASSWORD` | Senha do banco | Peça ao responsável técnico | | |
| `IP_FRONTEND` | Origem liberada no CORS | `<url>` | `<url>` | `<url>` |
| `BACKEND_LOGIN_UNIVERSAL` | Validação do token | `<url>` | `<url>` | `<url>` |

---

## Estrutura de pastas

<!-- Só os 2 primeiros níveis. Explique o que NÃO é óbvio. -->

```text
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
```

## Documentação complementar

| Documento | Onde |
|---|---|
| Wiki do sistema (negócio, arquitetura, fluxos) | [Wiki](<link da wiki>) |
| README do front-end | [<sistema>-front](<link do front>) |

## Suporte

- **Dúvidas técnicas:** <Nome> (<e-mail>)

<sub>Uso interno do ITI.</sub>
````

:::

## Regras

- **Nada de segredo no README.** Senha, token e usuário real não entram no README nem em arquivo versionado. Na tabela de variáveis, diga onde conseguir o valor.
- **`.env.example` versionado, `.env` não.** O `.env.example` traz os nomes das variáveis sem valores reais. O `.env` fica no `.gitignore`.
- **Versões fixas.** Escreva "Node 20.x" e "Java 17", não só "Node" e "Java".
- **Só 2 níveis de pastas.** Comente apenas o que não é óbvio pelo nome.
- **Mesmo merge request.** Mudou uma variável, porta ou passo do setup? Atualize o README no mesmo [MR](/git/merge-requests).
- **Badge em dia.** A versão do badge acompanha a [versão](/git/versionamento) publicada.

::: danger Senha já foi para o repositório?
Apagar do README não basta: ela continua no histórico do Git. Peça a troca da senha a quem cuida do serviço e só depois remova do arquivo.
:::

## Conferência

<Conferencia>

- O título diz se é o front-end ou a API.
- A tabela do topo aponta para o outro projeto do sistema e para a Wiki.
- As versões da stack estão fixas.
- O setup foi testado do zero, seguindo só o README.
- Não há senha, token nem usuário real no README.
- Existe `.env.example`, e o `.env` está no `.gitignore`.
- A estrutura de pastas tem no máximo 2 níveis.

</Conferencia>
