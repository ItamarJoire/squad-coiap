# Controle de Vistorias - api

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **Front** | [controle-vistorias-front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

API em Java 17 + Spring Boot 3.2. Este README cobre só a API. Para subir o sistema inteiro, veja o [projeto de execução](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao).

## Pré-requisitos

- Java (JDK) 17.0.10
- Maven 3.9.6 (já vem no projeto, pelo `./mvnw`)
- Acesso ao banco de dev (PostgreSQL 19.0), pela rede interna ou VPN

## Configuração

1. Copie `.env.example` para `.env`.
2. Preencha as variáveis:

| Variável | Para que serve | Exemplo (sem valor real) |
|---|---|---|
| `DB_HOST` | Host do PostgreSQL | `192.0.2.15` |
| `DB_PORT` | Porta do PostgreSQL | `5432` |
| `DB_NAME` | Nome do banco | `dafn` |
| `DB_USER` | Usuário do banco | Peça ao responsável técnico |
| `DB_PASSWORD` | Senha do banco | Peça ao responsável técnico |
| `CORS_ORIGEM` | URL do front liberada no CORS | `http://localhost:5173` |
| `LOGIN_URL` | Login Universal, para validar o token | `https://login-dev.exemplo.gov.br` |

Para testar, a API usa o banco de dev. Não é preciso subir banco local. O que é cada schema, tabela e coluna está no [dicionário de dados](https://git.iti.gov.br/dafn/banco-de-dados/dicionario-de-dados).

## Como rodar

```bash
./mvnw spring-boot:run
```

A API responde em `http://localhost:8080/health`.

## Como testar

```bash
./mvnw test
```

## Endpoints principais

- Vistorias: `GET /vistorias`, `POST /vistorias` e `GET /vistorias/{id}`
- Agenda: `GET /agenda?data=2026-01-15`
- Contrato completo: `http://localhost:8080/swagger-ui.html`
