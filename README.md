# Parar executar

npm install 

npm run dev


# Página da gestão (oculta)

A gestão cria e configura a estrutura de cada sistema (subgrupo, os três projetos, branches `homologacao` e `producao`, merge requests e tags). O passo a passo, manual e com script, fica numa página fora do menu e da busca. As páginas públicas só ensinam o time a preencher os modelos.

- Página: `/03df3a8beff7de32/` (arquivo `docs/03df3a8beff7de32/index.md`)
- Script dos sistemas: `/03df3a8beff7de32/criar-sistema.mjs` (arquivo `docs/public/03df3a8beff7de32/criar-sistema.mjs`)
- Script do dicionário de dados: `/03df3a8beff7de32/criar-dicionario.mjs` (arquivo `docs/public/03df3a8beff7de32/criar-dicionario.mjs`)

O endereço só é discreto, não é protegido: quem souber dele abre a página. Não o coloque em links de outras páginas.

A Wiki de cada sistema fica no projeto `<sistema>-execucao`. Os modelos de README e da Wiki ficam em `docs/.vitepress/theme/modelos`. Se mudar um modelo de README, atualize também a cópia dentro do script (`criar-sistema.mjs` para os sistemas, `criar-dicionario.mjs` para o dicionário).
