# Estrutura no GitLab

<p class="lead">Cada sistema tem um subgrupo próprio dentro do grupo dafn. O front-end e a API (back-end) ficam em projetos separados, dentro desse subgrupo.</p>

```txt
dafn/                          grupo da DAFN
└── meu-sistema/               subgrupo do sistema
    ├── meu-sistema-front      front-end
    └── meu-sistema-api        back-end (API)
```

Projetos que não são de um sistema, como esta documentação, ficam direto no grupo dafn.

## Por que um subgrupo por sistema

- **Acesso num lugar só:** quem é adicionado ao subgrupo tem acesso aos dois projetos, com o mesmo papel.
- **CI/CD compartilhado:** variáveis criadas no subgrupo valem para o front-end e para a API.
- **Trabalho junto:** issues, milestones e boards do subgrupo mostram as tarefas dos dois projetos.
- **Lista limpa:** o grupo dafn mostra um item por sistema, e não dois projetos soltos.

## Nomes

| Item | Nome | Caminho (URL) |
| --- | --- | --- |
| Subgrupo | Nome do sistema: `Meu Sistema` | Em minúsculas, com hífen: `meu-sistema` |
| Front-end | `meu-sistema-front` | Igual ao nome |
| Back-end | `meu-sistema-api` | Igual ao nome |

::: tip Por que repetir o nome do sistema nos projetos?
Ao clonar, a pasta sai como `meu-sistema-api`, e não só `api`. Em merge requests, buscas e notificações o nome do projeto também aparece sozinho, sem o subgrupo.
:::

## Criar com o script

O script <a href="/scripts/criar-sistema.mjs" download="criar-sistema.mjs" target="_self">criar-sistema.mjs</a> cria tudo de uma vez pela API do GitLab. Ele funciona em qualquer plano do GitLab.

| O que ele faz | Detalhe |
| --- | --- |
| Subgrupo | Privado, com o nome do sistema e o caminho em minúsculas, com hífen |
| Projetos | `<sistema>-front` e `<sistema>-api`, privados |
| [README](./documentacao) | No modelo do front-end e da API, já com o nome do sistema e os links preenchidos |
| [Branches](/git/branches) | `main`, `homologacao` e `dev`, com `dev` como padrão e as três protegidas |
| [Merge requests](/git/merge-requests) | Opções configuradas e o modelo de descrição em `.gitlab/merge_request_templates/Default.md` |
| [Tags](/git/versionamento) | `v*` protegidas: só Maintainers criam |
| [Wiki](./wiki) | Ligada na API e desligada no front-end |
| [Avatar](./imagem) | No subgrupo e nos dois projetos, se você passar `--avatar` |

Ele não altera um projeto que já existe. Se o subgrupo já existir, cria dentro dele só o projeto que falta.

### Antes de rodar

- **Node 18 ou superior.** Confira com `node --version`.
- **Permissão para criar subgrupos** no grupo dafn.
- **Token pessoal do GitLab:** clique na sua foto › **Edit profile › Access tokens › Add new token**, marque o escopo `api` e escolha uma data de expiração próxima. Não salve o token em arquivo nem mande para ninguém.

### Rodar

Baixe o <a href="/scripts/criar-sistema.mjs" download="criar-sistema.mjs" target="_self">script</a> e, na mesma pasta, rode primeiro com `--simular`. Esse modo só mostra o que seria feito, sem chamar o GitLab. Depois rode sem ele:

::: code-group

```powershell [PowerShell]
$env:GITLAB_TOKEN = "<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --avatar .\avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --avatar .\avatar.png
```

```bash [Bash]
export GITLAB_TOKEN="<seu token>"
node criar-sistema.mjs --nome "Meu Sistema" --avatar ./avatar.png --simular
node criar-sistema.mjs --nome "Meu Sistema" --avatar ./avatar.png
```

:::

| Opção | Para que serve |
| --- | --- |
| `--nome` | Nome do sistema, como aparece no GitLab. Obrigatório |
| `--caminho` | Caminho do subgrupo, se o gerado a partir do nome não servir |
| `--avatar` | PNG do avatar, exportado do modelo do Figma |
| `--grupo` | Grupo onde o subgrupo é criado. Padrão: `dafn` |
| `--simular` | Só mostra o que seria feito |

Depois, adicione as pessoas como membros do **subgrupo**.

## Criar pelo GitLab

Sem o script, faça pela tela do GitLab:

1. No grupo **dafn**, clique em **Novo subgrupo**.
2. Preencha o nome do sistema e confira o caminho (minúsculas, com hífen). Deixe a visibilidade como **Private**.
3. Dentro do subgrupo, clique em **Novo projeto › Criar projeto em branco** e crie `<sistema>-front`.
4. Repita o passo 3 para `<sistema>-api`.
5. Coloque o mesmo [avatar](./imagem) no subgrupo e nos dois projetos. No subgrupo, o campo fica em **Settings › General › Group avatar**.
6. Configure as [branches](/git/branches#como-configurar-no-gitlab), os [merge requests](/git/merge-requests#como-configurar-no-gitlab) e as [tags](/git/versionamento#como-configurar-no-gitlab) de cada projeto.
7. Adicione as pessoas como membros do **subgrupo**, não de cada projeto.

## Sistema que já existe

Um projeto que já está direto no grupo dafn pode ser movido para o subgrupo do sistema:

1. Crie o subgrupo, como em [Criar pelo GitLab](#criar-pelo-gitlab).
2. No projeto, vá em **Settings › General › Advanced › Transfer project** e escolha o subgrupo. É preciso ser Owner do projeto.
3. Se o nome não seguir o padrão, ajuste em **Settings › General**: o nome do projeto e, em **Advanced › Change path**, o caminho.
4. Em cada clone local, aponte para o novo endereço:

```sh
git remote set-url origin <novo endereço do projeto>
```

::: info Endereços antigos
O GitLab redireciona o endereço antigo para o novo, mas o redirecionamento some se outro projeto for criado com o caminho antigo. Por isso, atualize os clones e os links da documentação.
:::

## Conferência

<Conferencia>

- O sistema tem um subgrupo com o nome dele, dentro do grupo dafn.
- Dentro dele há `<sistema>-front` e `<sistema>-api`, e nada mais solto.
- Os caminhos estão em minúsculas, com hífen.
- Subgrupo e projetos estão com o mesmo [avatar](./imagem).
- Os membros foram adicionados no subgrupo.

</Conferencia>
