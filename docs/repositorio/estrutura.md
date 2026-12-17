# Estrutura no GitLab

<p class="lead">Cada sistema tem um subgrupo próprio dentro do grupo dafn. O front-end, a API (back-end) e o projeto de execução, que sobe os dois juntos, ficam em projetos separados, dentro desse subgrupo.</p>

```txt
dafn/                          grupo da DAFN
└── meu-sistema/               subgrupo do sistema
    ├── meu-sistema-front      front-end
    ├── meu-sistema-api        back-end (API)
    └── meu-sistema-execucao   como subir o sistema inteiro
```

Projetos que não são de um sistema, como esta documentação, ficam direto no grupo dafn.

## Por que um subgrupo por sistema

- **Acesso num lugar só:** quem é adicionado ao subgrupo tem acesso a todos os projetos do sistema, com o mesmo papel.
- **CI/CD compartilhado:** variáveis criadas no subgrupo valem para todos os projetos do sistema.
- **Trabalho junto:** issues, milestones e boards do subgrupo mostram as tarefas de todos os projetos.
- **Lista limpa:** o grupo dafn mostra um item por sistema, e não vários projetos soltos.

## Como criar

Siga este padrão de escrita para o nome, o caminho e a descrição do subgrupo e dos projetos:

| Item | Nome | Caminho (URL) | Descrição |
| --- | --- | --- | --- |
| Subgrupo | Nome do sistema: `Meu Sistema` | Em minúsculas, com hífen: `meu-sistema` | O que o sistema faz, em uma frase: `Emissão e consulta de certificados da AC Raiz` |
| Front-end | `meu-sistema-front` | Igual ao nome | `Meu Sistema - front` |
| Back-end | `meu-sistema-api` | Igual ao nome | `Meu Sistema - api` |
| Execução | `meu-sistema-execucao` | Igual ao nome | `Meu Sistema - execução local` |

A descrição dos projetos repete o título do [README](./documentacao#modelos) de cada um.

::: tip Por que repetir o nome do sistema nos projetos?
Ao clonar, a pasta sai como `meu-sistema-api`, e não só `api`. Em merge requests, buscas e notificações o nome do projeto também aparece sozinho, sem o subgrupo.
:::

1. No grupo **dafn**, clique em **Novo subgrupo**.
2. Preencha o nome do sistema, confira o caminho e preencha a descrição, como no quadro acima. Deixe a visibilidade como **Private**.
3. Dentro do subgrupo, clique em **Novo projeto › Criar projeto em branco** e crie `<sistema>-front`, com a descrição do quadro.
4. Repita o passo 3 para `<sistema>-api` e `<sistema>-execucao`.
5. Coloque em cada projeto o [README](./documentacao#modelos) do modelo.
6. Coloque o mesmo [avatar](./imagem) no subgrupo e nos três projetos. No subgrupo, o campo fica em **Settings › General › Group avatar**.
7. Configure as [branches](/git/branches#como-configurar-no-gitlab), os [merge requests](/git/merge-requests#como-configurar-no-gitlab) e as [tags](/git/versionamento#como-configurar-no-gitlab) de cada projeto.
8. Adicione as pessoas como membros do **subgrupo**, não de cada projeto.

## Sistema que já existe

Um projeto que já está direto no grupo dafn pode ser movido para o subgrupo do sistema:

1. Crie o subgrupo, como em [Como criar](#como-criar).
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
- Dentro dele há `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao`, e nada mais solto.
- Cada projeto tem a descrição e o README do modelo.
- Os caminhos estão em minúsculas, com hífen.
- Subgrupo e projetos estão com o mesmo [avatar](./imagem).
- Os membros foram adicionados no subgrupo.

</Conferencia>
