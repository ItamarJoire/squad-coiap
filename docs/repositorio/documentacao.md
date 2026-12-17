# Documentação

<p class="lead">Cada sistema tem três READMEs, um em cada projeto do subgrupo: o do front, o da API e o de execução, que ensina a subir os dois juntos. Eles respondem uma pergunta só: como subir e alterar o sistema. O contexto do sistema fica na Wiki.</p>

## README ou Wiki?

| | README | Wiki |
| --- | --- | --- |
| Pergunta que responde | Como subo e altero este projeto? | Como o sistema funciona e por quê? |
| Onde fica | Na raiz de cada projeto: `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao` | Uma por sistema, no projeto `<sistema>-api` |
| O que tem | Responsáveis, pré-requisitos, configuração e comandos | Negócio, glossário, arquitetura C4, fluxos e pessoas |
| Quem lê | Quem vai rodar o projeto pela primeira vez | Quem vai entender ou mudar uma regra |

Para montar a Wiki, veja o [modelo da Wiki](./wiki).

::: tip Não repita a Wiki no README
Problema que o sistema resolve, funcionalidades, perfis de acesso e diagramas ficam só na Wiki. O README tem uma frase de visão geral e o link para ela.
:::

## Os três READMEs

Todos começam com o mesmo quadro: área, responsáveis, situação e os links para os outros projetos e para a Wiki.

| Projeto | Para que serve | O que tem |
| --- | --- | --- |
| `<sistema>-front` | Subir e testar só o front | Pré-requisitos, variáveis `VITE_*`, como rodar, como testar, pastas e padrões |
| `<sistema>-api` | Subir e testar só a API | Pré-requisitos, variáveis, migrações do banco, como rodar, como testar e endpoints |
| `<sistema>-execucao` | Subir o sistema inteiro | Ordem para subir, ambientes e a tabela "Se algo travar" |

## Modelos

Os modelos vêm preenchidos com um sistema fictício, o **Controle de Vistorias**, para mostrar como cada seção fica de verdade. Os IPs, endereços e pessoas são inventados. Escolha o modelo do projeto e, na aba **Editar**, troque os dados do exemplo pelos do seu sistema e apague as linhas que não se aplicam. Confira na **Pré-visualização**, clique em **Copiar** e cole no `README.md` da raiz do projeto. A edição fica salva só no seu navegador.

### Front

<EditorModelo modelo="readme-front" arquivo="README.md" />

### API

<EditorModelo modelo="readme-api" arquivo="README.md" />

### Execução local

<EditorModelo modelo="readme-execucao" arquivo="README.md" />

## Regras

- **Nada de segredo no README.** Senha, token e usuário real não entram no README nem em arquivo versionado. Na tabela de variáveis, diga onde conseguir o valor.
- **`.env.example` versionado, `.env` não.** O `.env.example` traz os nomes das variáveis sem valores reais. O `.env` fica no `.gitignore`.
- **Links com o endereço do GitLab.** Para apontar para outro projeto do sistema, use o endereço completo no GitLab, e não um caminho relativo como `../`.
- **Versões exatas.** Escreva "Node 20.11.1" e "Java 17.0.10", não só "Node" e "Java".
- **Só 2 níveis de pastas.** Comente apenas o que não é óbvio pelo nome.
- **Mesmo merge request.** Mudou uma variável, porta ou passo do setup? Atualize o README no mesmo [MR](/git/merge-requests).
- **Badge em dia.** A versão do badge acompanha a [versão](/git/versionamento) publicada.

::: danger Senha já foi para o repositório?
Apagar do README não basta: ela continua no histórico do Git. Peça a troca da senha a quem cuida do serviço e só depois remova do arquivo.
:::

## Conferência

<Conferencia>

- O título diz se é o front, a API ou a execução local.
- O quadro do topo aponta para os outros projetos do sistema e para a Wiki.
- O README de execução sobe o sistema inteiro, na ordem banco, API e front.
- As versões da stack estão exatas.
- O setup foi testado do zero, seguindo só o README.
- Não há senha, token nem usuário real no README.
- Existe `.env.example`, e o `.env` está no `.gitignore`.
- A estrutura de pastas tem no máximo 2 níveis.

</Conferencia>
