# Estrutura no GitLab

<p class="lead">Cada sistema tem um subgrupo próprio dentro do grupo dafn, com o front-end, a API (back-end) e o projeto de execução, que sobe os dois juntos. A gestão cria e configura essa estrutura. Você recebe tudo pronto e preenche os modelos.</p>

```txt
dafn/                          grupo da DAFN
└── meu-sistema/               subgrupo do sistema
    ├── meu-sistema-front      front-end
    ├── meu-sistema-api        back-end (API)
    └── meu-sistema-execucao   como subir o sistema inteiro e a Wiki do sistema
```

Projetos que não são de um sistema, como esta documentação, ficam direto no grupo dafn.

## Por que um subgrupo por sistema

- **Acesso num lugar só:** quem é adicionado ao subgrupo tem acesso a todos os projetos do sistema, com o mesmo papel.
- **CI/CD compartilhado:** variáveis criadas no subgrupo valem para todos os projetos do sistema.
- **Trabalho junto:** issues, milestones e boards do subgrupo mostram as tarefas de todos os projetos.
- **Lista limpa:** o grupo dafn mostra um item por sistema, e não vários projetos soltos.

## O que já vem pronto

| Item | Como vem |
| --- | --- |
| Projetos | `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao`, com a descrição no padrão |
| [README](./documentacao) | O modelo de cada projeto, com o nome do sistema e os links entre os projetos. O resto é do sistema fictício do modelo |
| [Branches](/git/branches) | `homologacao` e `producao`, protegidas. `homologacao` é a padrão: todo MR novo já aponta para ela |
| Merge requests | O modelo de descrição já preenche todo MR novo |
| [Wiki](./documentacao#wiki) | Ligada no projeto `<sistema>-execucao`, ainda vazia. Os READMEs do front e da API já apontam para ela |
| [Avatar](/design-system/imagem) | O mesmo no subgrupo e nos três projetos |
| Membros | Você entra no subgrupo e tem acesso aos três projetos |

Faltou algo da lista, ou o projeto ainda não existe? Fale com a gestão.

## O que você preenche

Os READMEs entram pelo caminho de toda mudança: uma branch nova, que sai de `homologacao` e volta por merge request. A Wiki é editada direto no GitLab.

### README de cada projeto

Faça uma vez em cada um dos três projetos.

1. Clone o projeto. Ele já abre em `homologacao`:

```bash
git clone <endereço do projeto>
cd meu-sistema-front
```

2. Crie a branch do README:

```bash
git switch -c docs/readme
```

3. Preencha o `README.md` com o [modelo do projeto](./documentacao#modelos): troque os dados do sistema fictício pelos do seu sistema e apague as linhas que não se aplicam.
4. Teste o setup do zero, seguindo só o README.
5. Faça o commit e envie a branch:

```bash
git add README.md
git commit -m "docs: preenche o README"
git push -u origin docs/readme
```

6. O terminal mostra o link para abrir o merge request. Abra, confira se o destino é `homologacao` e preencha a descrição do modelo.
7. Outra pessoa do time revisa e faz o merge. A branch é apagada sozinha.

### Wiki do sistema

1. No projeto `<sistema>-execucao`, vá em **Plan › Wiki** e crie a página **home**.
2. Preencha com o [modelo da Wiki](./documentacao#modelo-da-wiki) e salve.

### Depois

Toda mudança seguinte, seja funcionalidade, correção ou documentação, segue o mesmo caminho: branch nova a partir de `homologacao`, merge request e revisão. Veja o passo a passo em [Branches](/git/branches).

## Conferência

<Conferencia>

- Os três projetos estão no subgrupo do sistema e você tem acesso a eles.
- Cada projeto tem só as branches `homologacao` e `producao`.
- Os três READMEs foram preenchidos, sem dados do sistema fictício.
- Cada README entrou por merge request para `homologacao`, revisado por outra pessoa.
- A Wiki do `<sistema>-execucao` tem a página **home** preenchida.

</Conferencia>
