<template>
  <section id="sobre" class="about-section">
    <div class="about-content">
      <span class="section-label">SOBRE NÓS</span>
      <h2 class="about-title">Um refúgio especial<br>para você</h2>
      <div class="about-divider"></div>
      <p class="about-text">
      Somos uma pousada familiar que, por muito tempo, foi um sonho e hoje se tornou realidade.<br><br>
      <span class="about-motto">"Conforto e praticidade no coração da Praia do Rosa."</span><br><br>
      É assim que definimos nossa essência: um lugar acolhedor, pensado para quem busca tranquilidade e
      a facilidade de estar perto de tudo.<br><br>
      Oferecemos apartamentos completos de 1 e 2 quartos, pensados para o seu máximo conforto e privacidade. Cada unidade dispõe de sala e quarto em cômodos separados, varanda agradável, além de banheiro e cozinha totalmente privativos. A cozinha já vem equipada com louças, talheres, copos, taças e outros itens indispensáveis para você se sentir em casa. Para o seu descanso e lazer, os apartamentos contam com ar-condicionado nos quartos e Smart TV de tela plana. Também fornecemos toalhas e roupas de cama para tornar sua estadia ainda mais prática e relaxante.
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
  color: #000;
  line-height: 1.9;
  margin-bottom: 1.5rem;
}

.about-motto {
  font-weight: 600;
}

@media (max-width: 768px) {
  .about-title br {
    display: none;
  }
}
</style>
