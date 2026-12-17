# Imagem do repositório

<p class="lead">Todo projeto da DAFN no GitLab usa o mesmo avatar: a sigla do sistema no centro e "DAFN" na faixa. Só a sigla muda. O tipo, interno ou externo, define as cores.</p>

<div class="exemplos">
  <p class="exemplos-titulo">Internos</p>
  <AvatarExemplo src="/midias/repositorio/avatar-casa.png" sigla="CASA" legenda="CASA" />
  <AvatarExemplo src="/midias/repositorio/avatar-sgc.png" sigla="SGC" legenda="SGC" />
  <AvatarExemplo src="/midias/repositorio/avatar-fisc.png" sigla="FISC" legenda="Fiscalização" />
  <AvatarExemplo src="/midias/repositorio/avatar-lu.png" sigla="LU" legenda="Login Universal" />
</div>

<div class="exemplos">
  <p class="exemplos-titulo">Externos</p>
  <AvatarExemplo src="/midias/repositorio/avatar-cicla.png" sigla="CICLA" legenda="CICLA" />
  <AvatarExemplo src="/midias/repositorio/avatar-mc.png" sigla="MC" legenda="Meu Certificado" />
  <AvatarExemplo src="/midias/repositorio/avatar-pac.png" sigla="PAC" legenda="API Portal AC" />
  <AvatarExemplo src="/midias/repositorio/avatar-estr.png" sigla="ESTR" legenda="estrutura-icp-brasil" />
</div>

O modelo fica no Figma, que é o ambiente das mídias da DAFN. As imagens acima foram exportadas de lá. Se o modelo mudar, a mudança é feita no Figma.

<LinkFigma texto="Abrir o modelo no Figma" />

## Interno ou externo?

| | Interno | Externo |
| --- | --- | --- |
| Quem usa | Equipe do ITI | Quem está fora do ITI, como o cidadão via gov.br |
| Padrão do front-end | DS interno (Login Universal) | DS externo (gov.br) |
| Visual | Azul com a digital | Fundo branco com as cores do gov.br |
| Exemplos | CASA, SGC, Fiscalização, Login Universal | CICLA, Meu Certificado, API Portal AC, estrutura-icp-brasil |

::: tip Na dúvida
Se o front-end usa o DS interno, o avatar é o interno. Se usa o padrão gov.br, é o externo.
:::

## Como escolher a sigla

- Até 5 letras, em maiúsculas.
- Nome composto vira iniciais: `modelo-padrao-repositorio` vira **MPR**.
- Uma palavra só vira abreviação: Catálogo vira **CAT**.
- Não repita "DAFN" na sigla: ela já está na faixa.
- O subgrupo do sistema e os três projetos (front-end, API e execução) usam o mesmo avatar (veja a [estrutura no GitLab](./estrutura)).

## Como gerar o avatar no Figma

1. No Figma, selecione o exemplo mais parecido com o seu sistema e duplique com <kbd>Ctrl</kbd> + <kbd>D</kbd>. A cópia já vem com a exportação configurada.
2. No painel da direita, escolha o **Tipo** (Interno ou Externo) e a quantidade de **Letras** da sigla, que ajusta o tamanho do texto. Depois digite a **Sigla**.
3. Com o avatar selecionado, clique em **Export** no painel da direita. Sai um PNG de 384 px, dentro do limite do GitLab.
4. Se a seção **Export** estiver vazia, clique em **+** e escolha **0.75x** e **PNG**.

::: warning Só troque a sigla
Não mude cores, digital, fonte nem faixa. Se a sigla não couber com até 5 letras, peça o ajuste do modelo.
:::

::: info Só tem acesso de visualização?
Use o menu do arquivo › **Duplicate to your drafts** e faça os passos na sua cópia.
:::

## Como colocar no GitLab

1. Abra o projeto no GitLab.
2. No menu lateral, vá em **Settings › General** (Configurações › Geral).
3. Na seção **Project avatar** (Avatar do projeto), clique em **Choose file** e escolha o PNG.
4. Clique em **Save changes**.

| Requisito | Valor |
| --- | --- |
| Arquivo | PNG exportado do modelo |
| Tamanho | 384 × 384 px (o modelo tem 512 px e exporta em 0.75x) |
| Peso máximo | 200 KiB |
| Quem pode trocar | Maintainer ou Owner do projeto |

## Conferência

<Conferencia>

- O tipo está certo (interno ou externo).
- A sigla tem até 5 letras, em maiúsculas, sem "DAFN".
- Subgrupo, front-end e API do sistema estão com o mesmo avatar.
- O PNG saiu do modelo do Figma, sem mudar cores, digital, fonte ou faixa.
- O avatar foi salvo em **Settings › General › Project avatar**.

</Conferencia>
