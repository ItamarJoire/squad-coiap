# Wiki

<p class="lead">Cada sistema tem uma Wiki: o lugar para entender como ele funciona e por quê. O README ensina a subir um projeto; a Wiki explica o negócio, a arquitetura e quem responde por cada parte.</p>

## Onde fica

- **Uma Wiki por sistema**, no projeto `<sistema>-api`. Os READMEs do front-end e da API apontam para ela.
- No GitLab, abra o projeto e vá em **Plan › Wiki**. Se o menu não aparecer, ative em **Settings › General › Visibility, project features, permissions › Wiki**.
- A primeira página deve se chamar **home**. Ela é a página de entrada.
- Enquanto couber, mantenha tudo nessa página. Se ela ficar longa demais, separe uma página por seção e deixe a **home** com o sumário.

::: tip Diagramas em Mermaid
O GitLab desenha os blocos `mermaid` direto na Wiki. Assim, o diagrama é texto: dá para alterar sem ferramenta de desenho e ver o que mudou no histórico.
:::

## O que vai em cada seção

| Seção | Pergunta que responde |
| --- | --- |
| 1. Comece por aqui | Por onde uma pessoa nova começa a ler? |
| 2. Contexto de negócio | Que problema o sistema resolve, quem usa, quais normas ele segue e quais estados o objeto principal percorre? |
| 3. Glossário | O que significa cada termo do negócio? |
| 4. Arquitetura (C4) | Quais são as peças, como conversam e onde rodam? |
| 5. Pessoas e responsabilidades | A quem perguntar sobre cada assunto? |
| 6. Histórico desta página | O que mudou na Wiki, quando e por quem? |

## Arquitetura no modelo C4

O [modelo C4](https://c4model.com) mostra o sistema em níveis de zoom. Faça pelo menos os níveis 1 e 2. O nível 3 vale para a API ou para o container com mais lógica.

| Nível | Mostra | Exemplo de elemento |
| --- | --- | --- |
| 1. Contexto | O sistema, quem usa e os sistemas com que ele conversa | Login Universal, SEI |
| 2. Containers | As peças que rodam ou guardam dados separadamente | Aplicação web, API, banco |
| 3. Componentes | Como um container se organiza por dentro | Controllers, services, rotina agendada |
| Implantação | Onde cada container roda | Host Docker, servidor de banco |

Use as mesmas cores em todos os sistemas. Os modelos abaixo já trazem essas cores:

| Elemento | Cor |
| --- | --- |
| Pessoa | `#08427b` |
| Nosso sistema | `#1168bd` |
| Container | `#438dd5` |
| Componente | `#85bbf0` |
| Externo (fora do controle do time) | `#999999` |

## Modelo

Edite o modelo na aba **Editar** e troque o que estiver entre `< >`. Nos diagramas, os campos para trocar estão entre `[ ]`, porque o Mermaid esconde o que está entre `< >`. Confira na **Pré-visualização**, clique em **Copiar** e cole na página **home**. A edição fica salva só no seu navegador.

<EditorModelo modelo="wiki" arquivo="home.md" />

## Regras

- **Nada de segredo.** Senha, token e usuário real não entram na Wiki.
- **Regra com origem.** Toda regra de negócio relevante aponta para o normativo ou para a decisão que a criou.
- **Diagrama confere com o código.** Se um fluxo foi copiado de outro sistema, refaça com o que este sistema faz de verdade.
- **Versão em dia.** Quando uma [versão](/git/versionamento) nova chegar em produção e mudar algo descrito aqui, atualize a Wiki, a linha **Versão documentada** e o histórico.
- **Mesmos termos.** Os termos do glossário são os mesmos usados no código e nas telas.

## Conferência

<Conferencia>

- A Wiki está no projeto `<sistema>-api`, na página **home**.
- Os READMEs do front-end e da API apontam para ela.
- Tem contexto de negócio, perfis de acesso, glossário e pelo menos os níveis 1 e 2 do C4.
- Os diagramas usam as cores padrão e os externos estão em cinza.
- Os fluxos descrevem o que este sistema faz, e não outro.
- A versão documentada e o histórico estão atualizados.

</Conferencia>
