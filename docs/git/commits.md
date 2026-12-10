# Commits

<p class="lead">As mensagens seguem o Conventional Commits: um tipo no começo diz o que o commit faz. O histórico fica fácil de ler, e dá para saber o próximo número de versão só olhando os commits.</p>

## Formato

```txt
tipo(escopo): descrição

corpo (opcional)

rodapé (opcional)
```

| Parte | Regra | Exemplo |
| --- | --- | --- |
| tipo | Um da [tabela de tipos](#tipos) | `feat` |
| escopo | Opcional. Módulo ou tela afetada, em minúsculas | `oid` |
| descrição | Verbo no presente ("cria", "corrige", "remove"), minúscula, sem ponto final, até 72 caracteres | `cria tela de bloqueio de OID` |
| corpo | O porquê, quando não é óbvio | |
| rodapé | Issue (`Refs #42`) e mudança que quebra compatibilidade | `Refs #42` |

```txt
feat(oid): cria tela de bloqueio de OID

O bloqueio era feito direto no banco pela CITEC. Agora o perfil Admin
bloqueia e desbloqueia pela tela, e o motivo fica registrado.

Refs #42
```

## Tipos

| Tipo | Quando usar | Efeito na [versão](./versionamento) |
| --- | --- | --- |
| `feat` | Funcionalidade nova para quem usa | MINOR |
| `fix` | Correção de erro | PATCH |
| `perf` | Melhora de desempenho | PATCH |
| `refactor` | Muda o código sem mudar o comportamento | Nenhum |
| `style` | Só formatação | Nenhum |
| `test` | Testes | Nenhum |
| `docs` | Só documentação (README, comentários) | Nenhum |
| `build` | Dependências, `Dockerfile`, `pom.xml`, `package.json` | Nenhum |
| `ci` | Pipeline (`.gitlab-ci.yml`) | Nenhum |
| `chore` | Outras tarefas, como subir a versão | Nenhum |

## Mudança que quebra compatibilidade

Coloque `!` depois do tipo e explique no rodapé, com `BREAKING CHANGE:`. Isso sobe o MAJOR da versão.

```txt
feat(pessoas)!: remove o campo cpf da resposta de /api/pessoas

BREAKING CHANGE: o CPF agora vem só em /api/pessoas/{id}. O front-end
precisa da versão 2.0.0 ou superior.

Refs #63
```

Veja o que conta como quebra em [Versionamento](./versionamento#o-que-quebra-compatibilidade).

## Exemplos

| Evite | Prefira |
| --- | --- |
| `ajustes` | `fix(pf): corrige máscara de CPF no cadastro` |
| `WIP` | Junte os commits antes do MR, ou use o título do MR no squash |
| `feat: Criada a tela.` | `feat(oid): cria tela de bloqueio de OID` |
| `fix: corrige CPF e muda layout da home` | Dois commits: um `fix` e um `style` |

## Boas práticas

- **Um commit, uma mudança.** Não misture formatação com lógica.
- **Em português**, como o resto da documentação.
- **Issue no rodapé:** `Refs #42`. O GitLab liga o commit à issue.
- **MR com squash:** o título do MR vira a mensagem do commit, então ele segue o mesmo padrão. Veja [Merge requests](./merge-requests#titulo).
