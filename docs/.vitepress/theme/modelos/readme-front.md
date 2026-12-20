# Controle de Vistorias - front

![Versão](https://badgen.net/badge/Versao/v1.4.2/orange?icon=gitlab)

| | |
|---|---|
| **Área responsável** | DAFN / COIAP |
| **Responsável técnico** | Maria Exemplo (maria.exemplo@exemplo.gov.br) |
| **Dono do produto** | João Fictício (joao.ficticio@exemplo.gov.br) |
| **Situação** | Em desenvolvimento |
| **API** | [controle-vistorias-api](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-api) |
| **Wiki** | [Wiki do sistema](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao/-/wikis/home) |

Aplicação web em React 18 + TypeScript + Vite. Este README cobre só o front. Para subir o sistema inteiro, veja o [projeto de execução](https://git.iti.gov.br/dafn/controle-vistorias/controle-vistorias-execucao).

## Pré-requisitos

- Node 20.11.1
- Gerenciador de pacotes: npm, versão 10.2.4

## Configuração

1. Copie `.env.example` para `.env`.
2. Preencha as variáveis:

| Variável | Para que serve | Exemplo (sem valor real) |
|---|---|---|
| `VITE_API_URL` | URL base da API | `http://localhost:8080` |
| `VITE_LOGIN_URL` | Tela de login do Login Universal | `https://login-dev.exemplo.gov.br` |
| `VITE_AMBIENTE` | Nome do ambiente, mostrado no topo da tela | `dev` |

## Como rodar

```bash
npm ci
npm run dev
```

Acesse `http://localhost:5173`.

## Como testar

```bash
npm test
```

## Estrutura de pastas

- `src/features/`: funcionalidades, uma pasta por tema (`vistorias`, `agenda`, `relatorios`)
- `src/components/`: componentes compartilhados (design system DAFN)

## Padrões

- Design system DAFN: pacote `componentes-react-dafn`
