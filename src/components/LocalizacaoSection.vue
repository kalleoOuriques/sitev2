<template>
  <section id="localizacao" class="localizacao-section">
    <div class="section-content">
      <span class="section-label">ONDE ESTAMOS</span>
      <h2 class="section-title">Localização</h2>
      <div class="section-divider"></div>
      <p class="section-text">
        Estamos localizados na deslumbrante Praia do Rosa, um dos destinos mais
        encantadores do litoral catarinense, cercados pela natureza exuberante.
      </p>
      
      <div class="map-container">
        <iframe 
          src="https://maps.google.com/maps?q=Villa+Barong+Praia+do+Rosa,+Imbituba,+SC,+Brazil&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%" 
          height="450" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade"
          title="Localização Villa Barong"
        ></iframe>
      </div>
      
      <div class="location-details">
        <div class="location-card">
          <span class="location-icon">📍</span>
          <div class="location-text">
            <strong>Villa Barong</strong>
            <span>Praia do Rosa, Imbituba - SC</span>
          </div>
        </div>
        <div class="location-card">
          <span class="location-icon">🚗</span>
          <div class="location-text">
            <strong>Como chegar</strong>
            <span>A 90km de Florianópolis</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.localizacao-section {
  padding: 5rem 2rem;
  background: var(--color-white);
  text-align: center;
}

.section-content {
  max-width: 1200px;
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
  color: var(--color-text);
  margin-bottom: 1rem;
}

.section-divider {
  width: 50px;
  height: 2px;
  background: var(--color-accent);
  margin: 0 auto 2.5rem;
}

.section-text {
  font-family: var(--font-sans);
  font-size: 1rem;
  color: var(--color-text-light);
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto 2.5rem;
}

.map-container {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  margin-bottom: 2.5rem;
}

.map-container iframe {
  display: block;
}

.location-details {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.location-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 2rem;
  background: var(--color-cream);
  border-radius: 8px;
  text-align: left;
}

.location-icon {
  font-size: 1.5rem;
}

.location-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.location-text strong {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--color-text);
}

.location-text span {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  color: var(--color-text-light);
}

@media (max-width: 768px) {
  .localizacao-section {
    padding: 3rem 1.5rem;
  }
  
  .map-container iframe {
    height: 350px;
  }
  
  .location-details {
    flex-direction: column;
    align-items: center;
  }
  
  .location-card {
    width: 100%;
    max-width: 300px;
  }
}
</style>
