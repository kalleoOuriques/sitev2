<template>
  <section id="localizacao" class="localizacao-section">
    <div class="section-content">
      <span class="section-label">ONDE ESTAMOS</span>
      <h2 class="section-title">Localização</h2>
      <div class="section-divider"></div>
      <p class="section-text">
        Localizados no coração do Rosa, no centrinho, oferecemos a conveniência de fazer tudo a pé. Confira a distância até os principais pontos da região.
      </p>
      <LocationPlaces :places="places" />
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
      
    </div>
  </section>
</template>

<script setup>
import LocationPlaces from './LocationPlaces.vue'

const places = [
  {
    name: 'Aloha',
    category: 'Bar',
    distance: '4 min a pé',
    image: '/places/aloha.png',
  },
  {
    name: 'Quintal Butiá',
    category: 'Casa noturna',
    distance: '10 min a pé',
    image: '/places/quintalbutia.png', // dentro de public/locais/
  },
  {
    name: 'Pico da Tribo',
    category: 'Casa noturna',
    distance: '10 min a pé',
    image: '/places/picodatribo.jpg', // dentro de public/locais/
  },
  {
    name: 'Bukit',
    category: 'Restaurante Steakhouse',
    distance: '2 min a pé',
    image: '/places/bukit.png', // dentro de public/locais/
  },
  {
    name: 'Silas',
    category: 'Padaria',
    distance: '2 min a pé',
    image: '/places/silas.jpg', // dentro de public/locais/
  },
  {
    name: 'Vavá',
    category: 'Mercado',
    distance: '2 min a pé',
    image: '/places/mercadovava.png', // dentro de public/locais/
  },
  {
    name: 'Made in Guarda',
    category: 'Loja de roupa',
    distance: '2 min a pé',
    image: '/places/madeinguarda.png', // dentro de public/locais/
  },
  {
    name: 'Gohen',
    category: 'Restaurante Japonês',
    distance: '2 min a pé',
    image: '/places/gohen.jpeg',
  },
  {
    name: 'Layback',
    category: 'Food park',
    distance: '2 min a pé',
    image: '/places/layback.png',
  },
]
</script>

<style scoped>
.localizacao-section {
  padding: 5rem 2rem;
  background: #f0e8e8;
  text-align: center;
}

.map-container {
  margin-top: 4rem; /* você já tem 2.5rem, pode manter */
}


.section-content {
  max-width: 1200px;
  margin: 0 auto;
  background-color: var(--color-white);
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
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
