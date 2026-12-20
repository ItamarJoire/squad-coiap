# Tipos de sistema

<p class="lead">Todo sistema da DAFN é interno ou externo. O tipo define o design system do front-end, o visual das telas e o cuidado com acessibilidade e celular. Saiba o tipo antes de desenhar a primeira tela.</p>

## Interno ou externo?

| | Interno | Externo |
| --- | --- | --- |
| Quem usa | A equipe do ITI, no trabalho do dia a dia | O cidadão e quem está fora do ITI |
| Como entra | Pelo Login Universal | Pela conta gov.br |
| Design system | DS interno da DAFN, o mesmo do Login Universal | Padrão Digital de Governo (gov.br) |
| Onde é usado | No computador, na maior parte do tempo | Em qualquer aparelho, muitas vezes no celular |
| Exemplos | Login Universal, CASA, SGC, Fiscalização | Meu Certificado, CICLA, API Portal AC, estrutura-icp-brasil |

::: tip Na dúvida
Pergunte quem vai usar. Se for só gente do ITI, entrando pelo Login Universal, é interno. Se o cidadão usar, mesmo que só uma parte do sistema, é externo.
:::

## Sistema interno

O **Login Universal** é a referência de sistema interno: telas de trabalho, feitas para quem usa o sistema todo dia. A tela abaixo segue o padrão dele, com nomes genéricos.

<figure class="captura">

![Exemplo de tela de sistema interno, com o cabeçalho, o menu lateral à esquerda, a busca e os cartões dos itens](/midias/design-system/sistema-interno.png)

<figcaption>Exemplo de sistema interno, no padrão do Login Universal</figcaption>
</figure>

### Como é

- **Cabeçalho:** a digital e o nome do sistema à esquerda. À direita, o botão de contraste, o nome e o perfil de quem entrou, e o botão **Sair**.
- **Menu lateral fixo**, com as opções em grupos e a página atual destacada em azul.
- **Título da página** grande, com uma frase de apoio logo abaixo.
- **Conteúdo de trabalho:** buscas, listas, cartões, filtros e cadastros. As telas podem ter mais informação, porque quem usa conhece o sistema.
- **Rodapé** azul-escuro de uma linha, com o nome do órgão.

## Sistema externo

O **Meu Certificado** é a referência de sistema externo: um serviço para o cidadão, que pode nunca ter visto o sistema antes. A tela abaixo segue o padrão dele, com nomes genéricos.

<figure class="captura">

![Exemplo de página inicial de sistema externo, com o cabeçalho do gov.br, o título do serviço, as perguntas frequentes e o rodapé do gov.br](/midias/design-system/sistema-externo.png)

<figcaption>Exemplo de sistema externo, no padrão do Meu Certificado</figcaption>
</figure>

### Como é

- **Cabeçalho do gov.br:** a marca gov.br e o nome do ministério à esquerda. À direita, o botão de contraste e **Entrar com gov.br**.
- **Nome do órgão e do serviço** logo abaixo do cabeçalho.
- **Conteúdo centralizado**, com largura limitada, e um título grande que diz o que o serviço faz, em linguagem simples.
- **Perguntas frequentes** que abrem e fecham, para tirar dúvidas sem sair da página.
- **Rodapé padrão do gov.br**, azul-escuro, com a marca e as colunas de links.

## Acessibilidade e celular

Os dois tipos precisam ser acessíveis. Nos externos, o cuidado é maior: o cidadão é quem mais usa, em qualquer aparelho e com qualquer necessidade.

| Cuidado | Interno | Externo |
| --- | --- | --- |
| Referência | WCAG 2.1, nível AA | WCAG 2.1, nível AA, e eMAG (Modelo de Acessibilidade em Governo Eletrônico) |
| Tela pequena | Funciona em notebook e tablet sem quebrar | Pensada primeiro para o celular, a partir de 360 px de largura |
| Linguagem | Os termos do negócio, como no glossário da [Wiki](/repositorio/documentacao#wiki) | Linguagem simples, sem sigla nem termo técnico sem explicação |
| Teste | No navegador, com teclado | Em celular de verdade, com teclado e com leitor de tela |

### Para todos os sistemas

- **Teclado:** tudo funciona só com o teclado, na ordem da leitura, com o foco sempre visível.
- **Contraste:** texto com contraste de pelo menos 4,5:1 com o fundo. O botão de contraste do cabeçalho vale para a tela inteira.
- **Rótulos:** todo campo tem rótulo, e toda imagem que informa algo tem texto alternativo.
- **Erros:** a mensagem diz o que aconteceu e como resolver, perto do campo com problema.
- **Zoom:** com o texto em 200%, a tela continua usável.

### A mais nos sistemas externos

- **Celular primeiro:** desenhe e construa a tela na largura do celular e depois amplie para o computador. Não pode haver rolagem para o lado.
- **Toque:** botões e links com área de toque de pelo menos 44 × 44 px e espaço entre eles.
- **Leitor de tela:** teste com o TalkBack, no Android, e com o NVDA, no computador. Mensagens que aparecem sem recarregar a página, como erro e sucesso, são anunciadas.
- **Linguagem simples:** frases curtas, na ordem direta, falando com o cidadão.
- **Conexão lenta:** a tela mostra que está carregando e não perde o que a pessoa já preencheu.

## O tipo em outros lugares

- **[Imagem do repositório](./imagem):** o avatar do sistema no GitLab tem as cores do tipo.
- **Front-end:** o tipo define o design system e os componentes usados nas telas.

## Conferência

<Conferencia>

- O tipo do sistema está definido: interno ou externo.
- O front-end usa o design system do tipo.
- Tudo funciona só com o teclado, com o foco visível.
- O contraste do texto é de pelo menos 4,5:1, e o botão de contraste funciona na tela inteira.
- Todo campo tem rótulo, e as imagens têm texto alternativo.
- Externo: a tela foi testada em celular de verdade, a partir de 360 px, sem rolagem para o lado.
- Externo: botões e links têm área de toque de pelo menos 44 × 44 px.
- Externo: a tela foi testada com leitor de tela e usa linguagem simples.

</Conferencia>
