# Merge requests

<p class="lead">Todo código entra nas branches fixas por merge request (MR). Ninguém faz o merge do próprio MR de tarefa: outra pessoa revisa antes.</p>

## Tipos de MR

| MR | De → para | Quem abre | Quem aprova | Squash |
| --- | --- | --- | --- | --- |
| Tarefa | `tipo/...` → `dev` | Quem fez | Outra pessoa do time | Sim |
| Promoção para homologação | `dev` → `homologacao` | Responsável técnico | Responsável técnico | Não |
| Promoção para produção | `homologacao` → `main` | Responsável técnico | Responsável técnico, com o aceite do dono do produto | Não |
| Correção urgente | `hotfix/...` → `main` | Quem fez | Responsável técnico | Sim |

::: info Por que não fazer squash na promoção?
O squash junta tudo num commit novo. Na promoção, isso deixaria `homologacao` e `main` com um histórico diferente de `dev`, e a próxima promoção daria conflito.
:::

## Título

- **MR de tarefa:** segue o [padrão de commit](./commits), porque vira a mensagem do commit no squash. Exemplo: `feat(oid): cria tela de bloqueio de OID`.
- **MR de promoção:** `Versão 1.5.0 para homologação` ou `Versão 1.5.0 para produção`.
- **Ainda não está pronto?** Comece o título com `Draft:`. O GitLab não deixa fazer o merge até você tirar.

## Descrição

Salve o modelo abaixo em `.gitlab/merge_request_templates/Default.md`. Com o nome `Default.md`, o GitLab já preenche a descrição de todo MR novo.

```md
## O que muda

<!-- Em 1 a 3 frases. -->

## Por quê

Refs #<número da issue>

## Como testar

1.
2.

## Telas

<!-- Front-end: antes e depois. Apague se não houver. -->

## Conferência

- [ ] Testei no meu ambiente
- [ ] Atualizei o README, se mudou variável, porta ou passo do setup
- [ ] Atualizei o `.env.example`, se criei variável
- [ ] Não há senha, token nem usuário real no código
- [ ] Descrevi acima a mudança de banco, se houver
```

## Revisão

Quem revisa confere:

- Faz o que a issue pede, e só isso.
- Funciona seguindo o **Como testar**.
- Os nomes no código seguem o glossário da [Wiki](/repositorio/wiki).
- README e `.env.example` estão em dia.
- Não há senha, token nem usuário real.

Comentários viram threads. Quem abriu o MR responde ou corrige, e quem comentou resolve a thread. O merge só sai com todas as threads resolvidas.

## Como configurar no GitLab

::: tip Criou com o script?
O [script de criação](/repositorio/estrutura#criar-com-o-script) já faz esta configuração e adiciona o modelo de descrição. Só **Pipelines must succeed** fica para quando o projeto tiver pipeline.
:::

Faça uma vez em cada projeto, como Maintainer, em **Settings › Merge requests**:

| Opção | Valor |
| --- | --- |
| Merge method | Merge commit |
| Squash commits when merging | Encourage |
| Enable "Delete source branch" option by default | Marcado |
| All threads must be resolved | Marcado |
| Pipelines must succeed | Marcado, se o projeto tiver pipeline |
