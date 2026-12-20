---
title: Criar sistema com o script
# Página da gestão: fora do menu, da busca e dos buscadores.
# O time cria os repositórios à mão, seguindo /repositorio/estrutura#como-criar.
search: false
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
// Links em HTML não recebem o base do site sozinhos (no GitHub Pages ele é /squad-coiap/).
import { withBase } from 'vitepress'
</script>

# Criar sistema com o script

<p class="lead">Página da gestão. Ela não aparece no menu nem na busca: o time cria os repositórios à mão, pela <a :href="withBase('/repositorio/estrutura#como-criar')">Estrutura no GitLab</a>, para se acostumar com o processo. Não compartilhe este endereço.</p>

O script <a :href="withBase('/03df3a8beff7de32/criar-sistema.mjs')" download="criar-sistema.mjs" target="_self">criar-sistema.mjs</a> cria tudo de uma vez pela API do GitLab. Ele funciona em qualquer plano do GitLab.

| O que ele faz | Detalhe |
| --- | --- |
| Subgrupo | Privado, com o nome do sistema e o caminho em minúsculas, com hífen. A descrição entra se você passar `--descricao` |
| Projetos | `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao`, privados, com a descrição no padrão da [estrutura](/repositorio/estrutura#como-criar) |
| [README](/repositorio/documentacao#modelos) | O modelo de cada projeto, já com o nome do sistema e os links entre os projetos preenchidos |
| [Branches](/git/branches) | `main`, `homologacao` e `dev`, com `dev` como padrão e as três protegidas |
| [Merge requests](/git/merge-requests) | Opções configuradas e o modelo de descrição em `.gitlab/merge_request_templates/Default.md` |
| [Tags](/git/versionamento) | `v*` protegidas: só Maintainers criam |
| [Wiki](/repositorio/wiki) | Ligada na API e desligada no front-end e na execução |
| [Avatar](/repositorio/imagem) | No subgrupo e nos três projetos, se você passar `--avatar` |

Ele não altera um projeto que já existe. Se o subgrupo já existir, cria dentro dele só o projeto que falta.

Nos projetos criados pelo script, o README já vem com o nome do sistema, os links entre os projetos e a versão `v0.1.0`. O resto ainda é do sistema fictício do modelo (pessoas, IPs, variáveis, comandos e o endereço do Outline): a equipe troca pelos dados reais.

::: warning Mudou um modelo de README?
Os modelos ficam em `docs/.vitepress/theme/modelos` e também dentro do script. Ao mudar um, atualize o outro.
:::

## Antes de rodar

- **Node 18 ou superior.** Confira com `node --version`.
- **Permissão para criar subgrupos** no grupo dafn.
- **Token pessoal do GitLab:** clique na sua foto › **Edit profile › Access tokens › Add new token**, marque o escopo `api` e escolha uma data de expiração próxima. Não salve o token em arquivo nem mande para ninguém.

## Rodar

Baixe o <a :href="withBase('/03df3a8beff7de32/criar-sistema.mjs')" download="criar-sistema.mjs" target="_self">script</a> e, na mesma pasta, rode primeiro com `--simular`. Esse modo só mostra o que seria feito, sem chamar o GitLab. Depois rode sem ele:

::: code-group

```powershell [PowerShell]
$env:GITLAB_TOKEN = "<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar .\avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar .\avatar.png
```

```bash [Bash]
export GITLAB_TOKEN="<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar ./avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --descricao "O que o sistema faz" --avatar ./avatar.png
```

:::

| Opção | Para que serve |
| --- | --- |
| `--nome` | Nome do sistema, como aparece no GitLab. Obrigatório |
| `--caminho` | Caminho do subgrupo, se o gerado a partir do nome não servir |
| `--descricao` | Descrição do subgrupo: o que o sistema faz, em uma frase |
| `--avatar` | PNG do avatar, exportado do modelo do Figma |
| `--grupo` | Grupo onde o subgrupo é criado. Padrão: `dafn` |
| `--simular` | Só mostra o que seria feito |

Depois, adicione as pessoas como membros do **subgrupo**.
