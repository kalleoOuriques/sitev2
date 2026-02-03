<script setup>
import { ref, computed } from 'vue'

// Apartment types with their photos
const apartmentTypes = ref([
  {
    id: 'area-gourmet',
    name: 'Área Gourmet',
    description: 'Quiosque com parrilla uruguaia e bancada para refeições.',
    thumbnail: '/facilities/piscina/2_piscina_vale.jpg',
    photos: [
      '/facilities/piscina/2_piscina_vale.jpg',
      '/facilities/piscina/3_piscina_espreguicadeira.jpg',
      '/facilities/piscina/1_piscina_casa.jpg',
      '/facilities/piscina/piscina_cascata.jpg',
      '/facilities/piscina/piscina_amenita.jpg',
    ]
  },
  {
    id: 'piscina',
    name: 'Piscina',
    description: 'Deck com piscina, hidromassagem, cascata, espreguiçadeiras e chuveiro externo.',
    thumbnail: '/facilities/piscina/2_piscina_vale.jpg',
    photos: [
      '/facilities/piscina/2_piscina_vale.jpg',
      '/facilities/piscina/3_piscina_espreguicadeira.jpg',
      '/facilities/piscina/1_piscina_casa.jpg',
      '/facilities/piscina/piscina_cascata.jpg',
      '/facilities/piscina/piscina_amenita.jpg',
    ]
  },
  {
    id: 'ap-1-quarto',
    name: 'Apartamento Térreo',
    description: 'Apartamento com 1 quarto, sala, cozinha, banheiro e varanda privativa.',
    thumbnail: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=150&h=100&fit=crop',
    photos: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&h=800&fit=crop',
    ]
  },
  {
    id: 'suite-casal',
    name: 'Apartamento com Sacada',
    description: 'Apartamento de 2 quartos com sala, cozinha, banheiro e sacada.',
    thumbnail: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=150&h=100&fit=crop',
    photos: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&h=800&fit=crop',
    ]
  }
])

const selectedApartment = ref(apartmentTypes.value[0])
const currentPhotoIndex = ref(0)

const currentPhoto = computed(() => {
  return selectedApartment.value.photos[currentPhotoIndex.value]
})

const totalPhotos = computed(() => {
  return selectedApartment.value.photos.length
})

function selectApartment(apartment) {
  selectedApartment.value = apartment
  currentPhotoIndex.value = 0
}

function nextPhoto() {
  if (currentPhotoIndex.value < totalPhotos.value - 1) {
    currentPhotoIndex.value++
  } else {
    currentPhotoIndex.value = 0
  }
}

function prevPhoto() {
  if (currentPhotoIndex.value > 0) {
    currentPhotoIndex.value--
  } else {
    currentPhotoIndex.value = totalPhotos.value - 1
  }
}
</script>

<template>
  <section id="facilidades" class="instalacoes-section">
    <div class="instalacoes-container">
      <!-- Left side - Title and Room list -->
      <div class="left-panel">
        <div class="left-content">
          <span class="section-label">CONHEÇA NOSSAS INSTALAÇÕES</span>
          <h2 class="section-title"><strong>Nossos Espaços</strong></h2>
          
          <div class="room-list">
            <div 
              v-for="apartment in apartmentTypes" 
              :key="apartment.id"
              class="room-item"
              :class="{ active: selectedApartment.id === apartment.id }"
              @click="selectApartment(apartment)"
            >
              <img :src="apartment.thumbnail" :alt="apartment.name" class="room-thumb">
              <div class="room-info">
                <h3 class="room-name">{{ apartment.name }}</h3>
                <p class="room-price">{{ apartment.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right side - Photo gallery -->
      <div class="right-panel">
        <div class="gallery-wrapper">
          <img :src="currentPhoto" :alt="selectedApartment.name" class="gallery-image">
          
          <!-- Navigation arrows -->
          <div class="gallery-controls">
            <button class="gallery-nav prev" @click="prevPhoto">
              <span>‹</span>
            </button>
            <button class="gallery-nav next" @click="nextPhoto">
              <span>›</span>
            </button>
          </div>
          
          <!-- Photo indicators -->
          <div class="gallery-dots">
            <span 
              v-for="(photo, index) in selectedApartment.photos" 
              :key="index"
              class="dot"
              :class="{ active: currentPhotoIndex === index }"
              @click="currentPhotoIndex = index"
            ></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.instalacoes-section {
  background: #f0e8e8;
  position: relative;
  z-index: 1;
  padding-top: 14rem;
  padding-bottom: 6rem;
}

.instalacoes-container {
  display: flex;
  min-height: 600px;
  max-height: 900px;
  max-width: 100%;
  margin: 0 auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

/* Left Panel */
.left-panel {
  width: 40%;
  background: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem;
}

.left-content {
  max-width: 400px;
}

.section-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.25em;
  color: #999;
  margin-bottom: 1.5rem;
}

.section-title {
  font-family: var(--font-serif);
  font-size: 2.75rem;
  font-weight: 400;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: 3rem;
}

/* Room List */
.room-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.room-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.25rem 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  background: transparent;
}

.room-item:hover {
  background: #fafafa;
}

.room-item.active {
  border-left-color: var(--color-burgundy);
  background: #fafafa;
}

.room-thumb {
  width: 130px;
  height: 90px;
  object-fit: cover;
  flex-shrink: 0;
  border-radius: 4px;
}

.room-info {
  text-align: left;
}

.room-name {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 400;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.room-price {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: #363636;
  font-weight: 300;
}

.room-price strong {
  color: var(--color-burgundy);
  font-weight: 600;
}

/* Right Panel - Gallery */
.right-panel {
  width: 60%;
  position: relative;
  overflow: hidden;
}

.gallery-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.5s ease;
}

.gallery-controls {
  position: absolute;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  gap: 0.5rem;
}

.gallery-nav {
  width: 50px;
  height: 50px;
  background: rgba(255,255,255,0.95);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  color: var(--color-text);
  transition: all 0.3s ease;
}

.gallery-nav:hover {
  background: var(--color-burgundy);
  color: white;
}

.gallery-dots {
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  display: flex;
  gap: 0.5rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot:hover {
  background: rgba(255,255,255,0.8);
}

.dot.active {
  background: white;
}

/* Mobile responsive */
@media (max-width: 900px) {
  .instalacoes-section {
    padding: 2rem;
  }
  
  .instalacoes-container {
    flex-direction: column;
    min-height: auto;
  }
  
  .left-panel {
    width: 100%;
    padding: 3rem 2rem;
  }
  
  .left-content {
    max-width: 100%;
    text-align: center;
  }
  
  .section-title {
    font-size: 2rem;
    margin-bottom: 2rem;
  }
  
  .room-list {
    gap: 0;
  }
  
  .room-item {
    justify-content: flex-start;
    border-left: none;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
  }
  
  .room-item.active {
    border-left: none;
    border-bottom-color: var(--color-burgundy);
  }
  
  .room-info {
    text-align: left;
  }
  
  .right-panel {
    width: 100%;
    height: 400px;
  }
  
  .gallery-controls {
    bottom: 1rem;
    right: 1rem;
  }
  
  .gallery-nav {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }
  
  .gallery-dots {
    bottom: 1rem;
    left: 1rem;
  }
}

@media (max-width: 480px) {
  .instalacoes-section {
    padding: 1.5rem;
  }
  
  .left-panel {
    padding: 2rem 1.5rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .room-thumb {
    width: 70px;
    height: 50px;
  }
  
  .room-name {
    font-size: 1rem;
  }
  
  .right-panel {
    height: 300px;
  }
}
</style>
