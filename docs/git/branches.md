# Branches

<p class="lead">Todo projeto tem três branches fixas, uma por ambiente. O trabalho do dia a dia acontece em branches de tarefa, que saem de <code>dev</code> e voltam para ela por merge request.</p>

## Branches fixas

| Branch | Ambiente | O que tem nela | Quem faz o merge |
| --- | --- | --- | --- |
| `dev` | Desenvolvimento | Tudo o que já foi revisado | Quem revisou o MR |
| `homologacao` | Homologação | A próxima versão, para o dono do produto validar | Responsável técnico |
| `main` | Produção | O que está no ar | Responsável técnico |

Ninguém faz push direto nas branches fixas: tudo entra por [merge request](./merge-requests).

## Caminho de uma mudança

```txt
feat/42-bloqueio-oid ──MR──▶ dev ──MR──▶ homologacao ──MR──▶ main ──▶ tag v1.5.0
     tarefa               revisão      validação do       produção
                                       dono do produto
```

1. Crie a branch de tarefa a partir de `dev` atualizada.
2. Abra um MR para `dev`. Depois da revisão e do merge, a mudança vai para o ambiente de desenvolvimento.
3. Quando um conjunto de mudanças estiver pronto, o responsável técnico define a [versão](./versionamento) e abre o MR de `dev` para `homologacao`.
4. O dono do produto valida em homologação.
5. Com o aceite, o responsável técnico abre o MR de `homologacao` para `main`. Depois do merge, cria a tag da versão.

## Branches de tarefa

O nome segue o formato `tipo/numero-descricao`:

| Parte | Regra | Exemplo |
| --- | --- | --- |
| tipo | O mesmo dos [commits](./commits#tipos): `feat`, `fix`, `docs`, `refactor`, `chore` | `feat` |
| numero | Número da issue no GitLab. Sem issue, deixe de fora | `42` |
| descricao | 2 a 4 palavras, minúsculas, com hífen e sem acento | `bloqueio-oid` |

| Tarefa | Branch |
| --- | --- |
| Nova tela de bloqueio de OID (issue 42) | `feat/42-bloqueio-oid` |
| Máscara de CPF errada (issue 57) | `fix/57-mascara-cpf` |
| Atualizar o README | `docs/readme-variaveis` |

```bash
git switch dev
git pull
git switch -c feat/42-bloqueio-oid
```

- **Uma branch por tarefa**, com vida curta: dias, não semanas.
- **`dev` andou?** Traga as mudanças para a sua branch com `git pull origin dev`.
- **Merge feito?** A branch é apagada. O MR já vem com **Delete source branch** marcado.

## Correção urgente em produção

Quando um erro em produção não pode esperar o caminho normal:

1. Crie `hotfix/numero-descricao` a partir de `main`.
2. Suba o PATCH da [versão](./versionamento#correcao-urgente) e abra o MR para `main`.
3. Depois do merge, crie a tag.
4. Leve a correção para trás: abra MRs de `main` para `homologacao` e para `dev`.

::: warning Não pule o passo 4
Sem ele, desenvolvimento e homologação continuam com o erro, e a próxima promoção pode dar conflito.
:::

## Como configurar no GitLab

::: tip Criou com o script?
O [script de criação](/repositorio/estrutura#criar-com-o-script) já cria as três branches e faz esta configuração.
:::

Faça uma vez em cada projeto, como Maintainer:

1. **Settings › Repository › Branch defaults:** branch padrão `dev`. Assim, todo MR novo já aponta para `dev`.
2. **Settings › Repository › Protected branches:** proteja as três branches fixas.

| Branch | Allowed to merge | Allowed to push and merge |
| --- | --- | --- |
| `dev` | Developers + Maintainers | No one |
| `homologacao` | Maintainers | No one |
| `main` | Maintainers | No one |

O responsável técnico é Maintainer. O restante do time é Developer.
