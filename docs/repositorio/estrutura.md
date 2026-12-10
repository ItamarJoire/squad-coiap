# Estrutura no GitLab

<p class="lead">Cada sistema tem um subgrupo próprio dentro do grupo dafn. O front-end e a API (back-end) ficam em projetos separados, dentro desse subgrupo.</p>

```txt
dafn/                          grupo da DAFN
└── meu-certificado/           subgrupo do sistema
    ├── meu-certificado-front  front-end
    └── meu-certificado-api    back-end (API)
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
| Subgrupo | Nome do sistema: `Meu Certificado` | Em minúsculas, com hífen: `meu-certificado` |
| Front-end | `meu-certificado-front` | Igual ao nome |
| Back-end | `meu-certificado-api` | Igual ao nome |

::: tip Por que repetir o nome do sistema nos projetos?
Ao clonar, a pasta sai como `meu-certificado-api`, e não só `api`. Em merge requests, buscas e notificações o nome do projeto também aparece sozinho, sem o subgrupo.
:::

## Como criar

1. No grupo **dafn**, clique em **Novo subgrupo**.
2. Preencha o nome do sistema e confira o caminho (minúsculas, com hífen). Deixe a visibilidade como **Private**.
3. Dentro do subgrupo, clique em **Novo projeto › Criar projeto em branco** e crie `<sistema>-front`.
4. Repita o passo 3 para `<sistema>-api`.
5. Coloque o mesmo [avatar](./imagem) no subgrupo e nos dois projetos. No subgrupo, o campo fica em **Settings › General › Group avatar**.
6. Adicione as pessoas como membros do **subgrupo**, não de cada projeto.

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

- O sistema tem um subgrupo com o nome dele, dentro do grupo dafn.
- Dentro dele há `<sistema>-front` e `<sistema>-api`, e nada mais solto.
- Os caminhos estão em minúsculas, com hífen.
- Subgrupo e projetos estão com o mesmo [avatar](./imagem).
- Os membros foram adicionados no subgrupo.
