<template>
  <section class="about-section">
    <div class="about-content">
      <span class="section-label">SOBRE NÓS</span>
      <h2 class="about-title">Um refúgio especial<br>para você</h2>
      <div class="about-divider"></div>
      <p class="about-text">
        Villa Barong é mais do que uma pousada – é um destino onde a 
        tranquilidade encontra o conforto. Aqui, cada detalhe foi pensado 
        para proporcionar uma experiência única de descanso e conexão 
        com a natureza.
      </p>
      <p class="about-text">
        Nossos espaços acolhedores e nossa equipe dedicada estão prontos 
        para fazer da sua estadia um momento inesquecível.
      </p>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding: 6rem 2rem;
  background: var(--color-white);
  text-align: center;
}

.about-content {
  max-width: 700px;
  margin: 0 auto;
}

.section-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: var(--color-accent);
  margin-bottom: 1.5rem;
}

.about-title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 5vw, 3rem);
  color: var(--color-text);
  margin-bottom: 1.5rem;
  line-height: 1.3;
}

.about-divider {
  width: 60px;
  height: 2px;
  background: var(--color-accent);
  margin: 0 auto 2rem;
}

.about-text {
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 300;
  color: var(--color-text-light);
  line-height: 1.9;
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .about-title br {
    display: none;
  }
}
</style>

