<template>
  <section id="home" class="hero">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <span class="hero-subtitle fade-in-up">Bem-vindo a</span>
      <h1 class="hero-title fade-in-up delay-1">Villa Barong</h1>
      <p class="hero-tagline fade-in-up delay-2">Pousada & Refúgio</p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 70vh;
  --hero-bg-photo: url('/facilities/apartamento_sacada/apartamento_sacada_praia_do_rosa_villa_barong_home.webp');
  background: linear-gradient(135deg, #722F37 0%, #5C252C 50%, #4A1F24 100%);
  background-image:
    linear-gradient(135deg, rgba(114, 47, 55, 0.92) 0%, rgba(92, 37, 44, 0.88) 50%, rgba(74, 31, 36, 0.92) 100%),
    var(--hero-bg-photo);
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  text-align: center;
  color: var(--color-white);
  padding: 6rem 0 0 0;
  overflow: visible;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  padding: 1rem;
  padding-bottom: 0;
  max-width: 1100px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-subtitle {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 0.75rem;
  opacity: 0;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 400;
  letter-spacing: 0.05em;
  margin-bottom: 0.25rem;
  text-shadow: 0 4px 30px rgba(0,0,0,0.3);
  opacity: 0;
}

.hero-tagline {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-style: italic;
  font-weight: 300;
  color: rgba(255,255,255,0.9);
  margin-bottom: 2rem;
  opacity: 0;
}

/* Animations */
.fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

.delay-1 { animation-delay: 0.1s; }
.delay-2 { animation-delay: 0.2s; }
.delay-3 { animation-delay: 0.3s; }

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .hero {
    padding-top: 5rem;
    min-height: 60vh;
    background-attachment: scroll;
  }

  .hero-title {
    font-size: clamp(2rem, 10vw, 3.5rem);
  }

  .hero-tagline {
    margin-bottom: 1.5rem;
  }
}
</style>

