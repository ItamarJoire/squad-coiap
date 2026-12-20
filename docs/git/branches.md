# Branches

<p class="lead">Todo projeto tem duas branches fixas: <code>homologacao</code> e <code>producao</code>. Ninguém trabalha direto nelas. Toda funcionalidade, correção ou mudança nasce numa branch nova, que sai de <code>homologacao</code> e volta para ela por merge request.</p>

## Branches fixas

| Branch | Ambiente | O que tem nela | Quem faz o merge |
| --- | --- | --- | --- |
| `homologacao` | Homologação | Tudo o que já foi revisado, para o dono do produto validar | Quem revisou o MR |
| `producao` | Produção | O que está no ar | Responsável técnico |

As duas são protegidas: ninguém faz push direto nelas. Tudo entra por [merge request](./merge-requests).

## Caminho de uma mudança

```txt
feat/42-bloqueio-oid ──MR──▶ homologacao ──MR──▶ producao ──▶ tag v1.5.0
   branch nova            revisão e validação      no ar
                          do dono do produto
```

::: warning Tudo o que está em homologacao vai junto para produção
A promoção leva `homologacao` inteira. Só faça o merge de uma branch quando ela estiver pronta para ir para produção na próxima versão.
:::

## Passo a passo

### 1. Comece de homologacao atualizada

```bash
git switch homologacao
git pull
```

### 2. Crie a branch da mudança

```bash
git switch -c feat/42-bloqueio-oid
```

O nome segue o [padrão de nomes](#nome-da-branch).

### 3. Trabalhe e faça os commits

Faça commits pequenos, com a mensagem no [padrão de commit](./commits):

```bash
git add .
git commit -m "feat(oid): cria tela de bloqueio de OID"
```

### 4. Envie a branch

```bash
git push -u origin feat/42-bloqueio-oid
```

Depois do primeiro envio, basta `git push`.

### 5. Abra o merge request

O terminal mostra o link para abrir o MR. Se preferir, vá no projeto, em **Code › Merge requests › New merge request**.

- **Destino:** `homologacao`. Já vem marcado, porque é a branch padrão.
- **Título:** no [padrão de commit](./commits), porque vira a mensagem do commit no squash.
- **Descrição:** preencha o modelo, que já vem no MR.

### 6. Revisão e merge

Outra pessoa do time revisa. Se houver comentário, corrija na mesma branch e faça `git push` de novo: o MR atualiza sozinho. Com tudo resolvido, quem revisou faz o merge, e a branch é apagada.

### 7. Validação em homologação

A mudança vai para o ambiente de homologação, e o dono do produto valida. Se reprovar, a correção segue o mesmo caminho, numa branch nova.

### 8. Promoção para produção

Com o aceite do dono do produto, o responsável técnico define a [versão](./versionamento), abre o MR de `homologacao` para `producao` e, depois do merge, cria a tag.

### Depois do merge

Limpe a branch local e volte para `homologacao`:

```bash
git switch homologacao
git pull
git branch -d feat/42-bloqueio-oid
```

## Nome da branch

O nome segue o formato `tipo/numero-descricao`:

| Parte | Regra | Exemplo |
| --- | --- | --- |
| tipo | O mesmo dos [commits](./commits#tipos): `feat`, `fix`, `docs`, `refactor`, `chore` | `feat` |
| numero | Número da issue no GitLab. Sem issue, deixe de fora | `42` |
| descricao | 2 a 4 palavras, minúsculas, com hífen e sem acento | `bloqueio-oid` |

| Mudança | Branch |
| --- | --- |
| Nova tela de bloqueio de OID (issue 42) | `feat/42-bloqueio-oid` |
| Máscara de CPF errada (issue 57) | `fix/57-mascara-cpf` |
| Preencher o README | `docs/readme` |

- **Uma branch por mudança**, com vida curta: dias, não semanas.
- **`homologacao` andou?** Traga as mudanças para a sua branch com `git pull origin homologacao`.
- **Merge feito?** A branch é apagada no GitLab. O MR já vem com **Delete source branch** marcado.

## Correção urgente em produção

Quando um erro em produção não pode esperar a próxima promoção:

1. Crie `hotfix/numero-descricao` a partir de `producao`:

```bash
git switch producao
git pull
git switch -c hotfix/63-login-expirado
```

2. Corrija, suba o PATCH da [versão](./versionamento#correcao-urgente) e abra o MR para `producao`.
3. Depois do merge, o responsável técnico cria a tag.
4. Leve a correção para `homologacao`: abra um MR de `producao` para `homologacao`.

::: warning Não pule o passo 4
Sem ele, homologação continua com o erro, e a próxima promoção pode desfazer a correção ou dar conflito.
:::
