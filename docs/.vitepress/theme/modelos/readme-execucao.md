# Controle de Vistorias - execução local

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **Front** | [controle-vistorias-front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front) |
| **API** | [controle-vistorias-api](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

Este projeto reúne o que é preciso para subir o sistema completo. Front e API têm seus próprios READMEs, linkados abaixo.

- [Front](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-front)
- [API](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api)

## Pré-requisitos

- Node 20.11.1, Java (JDK) 17.0.10
- Acesso à rede interna ou VPN, para o banco e os serviços de dev

## Ordem para subir

O banco é o de dev: não há banco para subir no seu computador.

1. **API:** com o `.env` apontando para o banco de dev, suba com `./mvnw spring-boot:run` e confirme em `http://localhost:8080/health`.
2. **Front:** suba com `npm run dev` e acesse `http://localhost:5173`.

## Ambientes

| Ambiente | Banco | API | Acesso |
|---|---|---|---|
| dev | `192.0.2.15:5432` | `http://192.0.2.20:8080` | rede interna / VPN |
| hmg | `198.51.100.15:5432` | `https://vistorias-hmg.exemplo.gov.br/api` | perfil de homologação |
| prd | `203.0.113.15:5432` | `https://vistorias.exemplo.gov.br/api` | somente produção |

Troque de ambiente trocando o `.env` correspondente. Os valores reais ficam no cofre de senhas da equipe, nunca no repositório.

## Se algo travar

Registre aqui o problema e a solução, para o próximo não travar no mesmo ponto.

| Sintoma | Causa | Solução |
|---|---|---|
| A API não sobe: `Connection refused` no banco | Fora da VPN | Conecte na VPN e suba de novo |
| O front abre, mas a lista de vistorias fica vazia | `VITE_API_URL` apontando para hmg | Corrija o `.env` do front e reinicie o `npm run dev` |
| Erro de CORS no navegador | `CORS_ORIGEM` diferente da URL do front | Use `http://localhost:5173` no `.env` da API |
