<template>
  <section id="passeios" class="passeios-section">
    <div class="section-content">
      <span class="section-label">EXPLORE A REGIÃO</span>
      <h2 class="section-title">Passeios</h2>
      <div class="section-divider"></div>
      <div class="passeios-grid">
        <div class="passeio-card">
          <span class="passeio-icon">🏖️</span>
          <h3>Praias</h3>
          <p>Praias paradisíacas a poucos minutos</p>
        </div>
        <div class="passeio-card">
          <span class="passeio-icon">🥾</span>
          <h3>Trilhas</h3>
          <p>Trilhas ecológicas na mata atlântica</p>
        </div>
        <div class="passeio-card">
          <span class="passeio-icon">🚤</span>
          <h3>Passeios de Barco</h3>
          <p>Navegue pelas águas cristalinas</p>
        </div>
        <div class="passeio-card">
          <span class="passeio-icon">🍽️</span>
          <h3>Gastronomia</h3>
          <p>Restaurantes e sabores locais</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.passeios-section {
  padding: 5rem 2rem;
  background: linear-gradient(135deg, #722F37 0%, #4A1F24 100%);
  text-align: center;
  color: var(--color-white);
}

.section-content {
  max-width: 1000px;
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

.section-title {
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  color: var(--color-white);
  margin-bottom: 1rem;
}

.section-divider {
  width: 50px;
  height: 2px;
  background: var(--color-accent);
  margin: 0 auto 2.5rem;
}

.passeios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.passeio-card {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
  padding: 2rem 1.5rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.1);
  transition: transform 0.3s ease, background 0.3s ease;
}

.passeio-card:hover {
  transform: translateY(-5px);
  background: rgba(255,255,255,0.12);
}

.passeio-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 1rem;
}

.passeio-card h3 {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--color-white);
  margin-bottom: 0.5rem;
}

.passeio-card p {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  color: rgba(255,255,255,0.7);
}

@media (max-width: 768px) {
  .passeios-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .passeios-grid {
    grid-template-columns: 1fr;
  }
}
</style>

