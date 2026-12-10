<template>
  <footer class="rodape-dafn">
    <p>
      Instituto Nacional de Tecnologia da Informação - ITI · Diretoria de Auditoria, Fiscalização e Normatização.
      <strong>Direitos reservados</strong>
    </p>
  </footer>
</template>

<style scoped>
.rodape-dafn {
  /* Fica acima do menu lateral fixo (z-index 25 no desktop) e abaixo do cabeçalho. */
  position: relative;
  z-index: 26;
  padding: 20px 32px;
  background: var(--footer-surface);
}

.rodape-dafn p {
  margin: 0;
  text-align: center;
  font-size: var(--font-size-scale-base);
  line-height: var(--font-line-height-medium);
  color: var(--white);
}
</style>
