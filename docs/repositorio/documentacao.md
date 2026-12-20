# Documentação

<p class="lead">Cada sistema tem três READMEs, um em cada projeto do subgrupo, e uma Wiki. O README ensina a subir e alterar o projeto. A Wiki, no projeto de execução, explica como o sistema funciona e por quê.</p>

## README ou Wiki?

| | README | Wiki |
| --- | --- | --- |
| Pergunta que responde | Como subo e altero este projeto? | Como o sistema funciona e por quê? |
| Onde fica | Na raiz de cada projeto: `<sistema>-front`, `<sistema>-api` e `<sistema>-execucao` | Uma por sistema, no projeto `<sistema>-execucao` |
| O que tem | Responsáveis, pré-requisitos, configuração e comandos | Negócio, glossário, arquitetura C4, fluxos e pessoas |
| Quem lê | Quem vai rodar o projeto pela primeira vez | Quem vai entender ou mudar uma regra |

::: tip Não repita a Wiki no README
Problema que o sistema resolve, funcionalidades, perfis de acesso e diagramas ficam só na Wiki. O README tem uma frase de visão geral e o link para ela.
:::

## README

### Os três READMEs

Todos começam com o mesmo quadro: área, responsáveis, situação e os links para os outros projetos e para a Wiki do projeto de execução.

| Projeto | Para que serve | O que tem |
| --- | --- | --- |
| `<sistema>-front` | Subir e testar só o front | Pré-requisitos, variáveis `VITE_*`, como rodar, como testar, pastas e padrões |
| `<sistema>-api` | Subir e testar só a API | Pré-requisitos, variáveis, acesso ao banco de dev, como rodar, como testar e endpoints |
| `<sistema>-execucao` | Subir o sistema inteiro | Ordem para subir, ambientes e a tabela "Se algo travar" |

### Modelos

Os modelos vêm preenchidos com um sistema fictício, o **Controle de Vistorias**, para mostrar como cada seção fica de verdade. Os IPs, endereços e pessoas são inventados. Escolha o modelo do projeto e, na aba **Editar**, troque os dados do exemplo pelos do seu sistema e apague as linhas que não se aplicam. Confira na **Pré-visualização**, clique em **Copiar** e cole no `README.md` da raiz do projeto, numa branch nova, como no [passo a passo](./estrutura#readme-de-cada-projeto). A edição fica salva só no seu navegador.

#### Front

<EditorModelo modelo="readme-front" arquivo="README.md" />

#### API

<EditorModelo modelo="readme-api" arquivo="README.md" />

#### Execução local

<EditorModelo modelo="readme-execucao" arquivo="README.md" />

### Regras do README

- **Nada de segredo no README.** Senha, token e usuário real não entram no README nem em arquivo versionado. Na tabela de variáveis, diga onde conseguir o valor.
- **`.env.example` versionado, `.env` não.** O `.env.example` traz os nomes das variáveis sem valores reais. O `.env` fica no `.gitignore`.
- **Links com o endereço do GitLab.** Para apontar para outro projeto do sistema ou para a Wiki, use o endereço completo no GitLab, e não um caminho relativo como `../`.
- **Versões exatas.** Escreva "Node 20.11.1" e "Java 17.0.10", não só "Node" e "Java".
- **Só 2 níveis de pastas.** Comente apenas o que não é óbvio pelo nome.
- **Mesmo merge request.** Mudou uma variável, porta ou passo do setup? Atualize o README no mesmo [MR](/git/merge-requests).
- **Badge em dia.** A versão do badge acompanha a [versão](/git/versionamento) publicada.

::: danger Senha já foi para o repositório?
Apagar do README não basta: ela continua no histórico do Git. Peça a troca da senha a quem cuida do serviço e só depois remova do arquivo.
:::

## Wiki

### Onde fica

- **Uma Wiki por sistema**, no projeto `<sistema>-execucao`. Os READMEs do front-end e da API apontam para ela.
- No GitLab, abra o projeto de execução e vá em **Plan › Wiki**. Ela já vem ligada. Se o menu não aparecer, fale com a gestão.
- A primeira página deve se chamar **home**. Ela é a página de entrada, e é para ela que os READMEs apontam.
- Enquanto couber, mantenha tudo nessa página. Se ela ficar longa demais, separe uma página por seção e deixe a **home** com o sumário.

::: tip Diagramas em Mermaid
O GitLab desenha os blocos `mermaid` direto na Wiki. Assim, o diagrama é texto: dá para alterar sem ferramenta de desenho e ver o que mudou no histórico.
:::

### O que vai em cada seção

| Seção | Pergunta que responde |
| --- | --- |
| 1. Comece por aqui | Por onde uma pessoa nova começa a ler? |
| 2. Contexto de negócio | Que problema o sistema resolve, quem usa, quais normas ele segue e quais estados o objeto principal percorre? |
| 3. Glossário | O que significa cada termo do negócio? |
| 4. Arquitetura (C4) | Quais são as peças, como conversam e onde rodam? |
| 5. Pessoas e responsabilidades | A quem perguntar sobre cada assunto? |
| 6. Histórico desta página | O que mudou na Wiki, quando e por quem? |

### Arquitetura no modelo C4

O [modelo C4](https://c4model.com) mostra o sistema em níveis de zoom. Faça pelo menos os níveis 1 e 2. O nível 3 vale para a API ou para o container com mais lógica.

| Nível | Mostra | Exemplo de elemento |
| --- | --- | --- |
| 1. Contexto | O sistema, quem usa e os sistemas com que ele conversa | Login Universal, SEI |
| 2. Containers | As peças que rodam ou guardam dados separadamente | Aplicação web, API, banco |
| 3. Componentes | Como um container se organiza por dentro | Controllers, services, rotina agendada |
| Implantação | Onde cada container roda | Host Docker, servidor de banco |

Use as mesmas cores em todos os sistemas. O modelo abaixo já traz essas cores:

| Elemento | Cor |
| --- | --- |
| Pessoa | `#08427b` |
| Nosso sistema | `#1168bd` |
| Container | `#438dd5` |
| Componente | `#85bbf0` |
| Externo (fora do controle do time) | `#999999` |

### Modelo da Wiki

Edite o modelo na aba **Editar** e troque o que estiver entre `< >`. Nos diagramas, os campos para trocar estão entre `[ ]`, porque o Mermaid esconde o que está entre `< >`. Confira na **Pré-visualização**, clique em **Copiar** e cole na página **home** da Wiki. A edição fica salva só no seu navegador.

<EditorModelo modelo="wiki" arquivo="home.md" />

### Regras da Wiki

- **Nada de segredo.** Senha, token e usuário real não entram na Wiki.
- **Regra com origem.** Toda regra de negócio relevante aponta para o normativo ou para a decisão que a criou.
- **Diagrama confere com o código.** Se um fluxo foi copiado de outro sistema, refaça com o que este sistema faz de verdade.
- **Versão em dia.** Quando uma [versão](/git/versionamento) nova chegar em produção e mudar algo descrito aqui, atualize a Wiki, a linha **Versão documentada** e o histórico.
- **Mesmos termos.** Os termos do glossário são os mesmos usados no código e nas telas.

## Conferência

<Conferencia>

- O título de cada README diz se é o front, a API ou a execução local.
- O quadro do topo de cada README aponta para os outros projetos do sistema e para a Wiki.
- O README de execução sobe o sistema inteiro, na ordem API e front, usando o banco de dev.
- As versões da stack estão exatas.
- O setup foi testado do zero, seguindo só o README.
- Não há senha, token nem usuário real nos READMEs nem na Wiki.
- Existe `.env.example`, e o `.env` está no `.gitignore`.
- A estrutura de pastas tem no máximo 2 níveis.
- A Wiki está no projeto `<sistema>-execucao`, na página **home**.
- A Wiki tem contexto de negócio, perfis de acesso, glossário e pelo menos os níveis 1 e 2 do C4.
- Os diagramas usam as cores padrão e os externos estão em cinza.
- A versão documentada e o histórico da Wiki estão atualizados.

</Conferencia>
