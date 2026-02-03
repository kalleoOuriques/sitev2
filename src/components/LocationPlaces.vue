<template>
    <div class="places">
      <div class="places-grid">
        <article v-for="place in places" :key="place.name" class="place-card">
          <div class="place-avatar">
            <img
              v-if="place.image"
              :src="place.image"
              :alt="`Logo ou foto de ${place.name}`"
              loading="lazy"
            />
            <div v-else class="place-fallback" aria-hidden="true"></div>
          </div>
  
          <h3 class="place-name"><strong>{{ place.name }}</strong></h3>
          <p class="place-category">{{ place.category }}</p>
          <p class="place-distance">{{ place.distance }}</p>
        </article>
      </div>
    </div>
  </template>
  
  <script setup>
  defineProps({
    places: {
      type: Array,
      default: () => [],
    },
  })
  </script>
  
  <style scoped>
  .places {
  max-width: 1200px;
  margin: 0 auto;
}

.places-grid {
  display: grid;
  gap: 2.5rem; /* mais espaçamento */
  grid-template-columns: repeat(3, minmax(0, 1fr)); /* 3 por linha */
}

.place-card {
  padding: 2rem 1.75rem 1.75rem;
  text-align: center;
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.place-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.12);
}

.place-avatar {
  width: 140px;   /* maior */
  height: 140px;  /* maior */
  border-radius: 999px;
  margin: 0 auto 1.25rem;
  overflow: hidden;
  background: var(--color-white);
  border: 2px solid rgba(0, 0, 0, 0.06);
  display: grid;
  place-items: center;
}

.place-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.place-name {
  font-family: var(--font-serif);
  font-size: 1.5rem; /* maior */
  color: var(--color-text);
  margin: 0 0 0.5rem;
  line-height: 1.3;
}

.place-category {
  font-family: var(--font-sans);
  font-size: 0.95rem; /* maior */
  color: var(--color-text-light);
  margin: 0 0 0.9rem;
}

.place-distance {
  font-family: var(--font-sans);
  font-size: 1rem; /* maior */
  color: var(--color-text);
  font-weight: 600;
  margin: 0;
}

/* Responsivo */
@media (max-width: 1024px) {
  .places-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
  }
}

@media (max-width: 640px) {
  .places-grid {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }

  .place-avatar {
    width: 88px;
    height: 88px;
  }
}

</style>
  