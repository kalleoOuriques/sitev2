<script setup>
import { ref, computed, nextTick, onUnmounted } from 'vue'

const apartmentTypes = ref([
  {
    id: 'piscina',
    name: 'Piscina',
    description: 'Deck com piscina, hidromassagem, cascata, espreguiçadeiras e chuveiro externo.',
    thumbnail: '/facilities/piscina/piscina_praia-do-rosa-piscina-1.webp',
    photos: [
      '/facilities/piscina/piscina_praia-do-rosa-piscina-1.webp',
      '/facilities/piscina/piscina_praia-do-rosa-piscina-2.webp',
      '/facilities/piscina/piscina_praia-do-rosa-piscina-3.webp',
      '/facilities/piscina/piscina_praia-do-rosa-piscina-4.webp',
      '/facilities/piscina/piscina_praia-do-rosa-piscina-5.webp',
    ]
  },
  {
    id: 'area-gourmet',
    name: 'Área da Churrasqueira',
    description: 'Quiosque com parrilla uruguaia e bancada para refeições.',
    thumbnail: '/facilities/area_churrasco/churrasqueira_piscina_05.webp',
    photos: [
      '/facilities/area_churrasco/churrasqueira_piscina_05.webp',
      '/facilities/area_churrasco/churrasqueira_piscina_1.webp',
      '/facilities/area_churrasco/churrasqueira_parilla.webp',
      '/facilities/area_churrasco/churrasqueira_bancos.webp',
      '/facilities/area_churrasco/churrasqueira_bancos_parilla.webp'
    ]
  },
  {
    id: 'ap-2-quartos',
    name: 'Apartamento com Sacada',
    description: 'Apartamento de 2 quartos com sala, cozinha, banheiro e sacada.',
    thumbnail: '/facilities/apartamento_sacada/apartamento_sacada_praia_do_rosa_villa_barong_home.webp',
    photos: [
      '/facilities/apartamento_sacada/apartamento_sacada_praia_do_rosa_villa_barong_home.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_vista.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_sala_1.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_cozinha_1.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_cozinha_2.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_quarto_cima_1.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_quarto_cima_4.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_quarto_cima_2_1.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_quarto_cima_2_2.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_banheiro_1.webp',
      '/facilities/apartamento_sacada/apartamento_sacada_banheiro_2.webp',
    ]
  },
  {
    id: 'ap-1-quarto',
    name: 'Apartamento Térreo',
    description: 'Apartamento com 1 quarto, sala, cozinha, banheiro e varanda privativa.',
    thumbnail: '/facilities/apartamento_terreo/apartamento_terreo_varanda.webp',
    photos: [
      '/facilities/apartamento_terreo/apartamento_terreo_varanda.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_varanda_1.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_sala.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_sala_varanda.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_cozinha.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_quarto_2.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_quarto_4.webp',
      '/facilities/apartamento_terreo/apartamento_terreo_banheiro_1.webp',
    ]
  }
])

const selectedApartment = ref(apartmentTypes.value[0])
const currentPhotoIndex = ref(0)
const galleryPanelRef = ref(null)
const fullscreenOpen = ref(false)

/** Mesmo breakpoint de `flex-direction: column` no CSS — lista acima, galeria abaixo */
const MOBILE_GALLERY_LAYOUT = '(max-width: 1300px)'

const currentPhoto = computed(() => {
  return selectedApartment.value.photos[currentPhotoIndex.value]
})

const totalPhotos = computed(() => {
  return selectedApartment.value.photos.length
})

function selectApartment(apartment) {
  selectedApartment.value = apartment
  currentPhotoIndex.value = 0
  if (typeof window === 'undefined' || !window.matchMedia(MOBILE_GALLERY_LAYOUT).matches) return
  nextTick(() => {
    const panel = galleryPanelRef.value
    if (!panel) return
    const rect = panel.getBoundingClientRect()
    // Sobe um pouco além do topo da imagem para deixá-la mais centralizada no mobile.
    const offset = 128
    const targetTop = Math.max(0, window.scrollY + rect.top - offset)
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  })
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

/** Swipe horizontal no mobile (e telas touch) para trocar foto */
let galleryTouchStartX = 0
let galleryTouchStartY = 0
let gallerySwipeTracking = false

const SWIPE_MIN_DISTANCE = 50

function onGalleryTouchStart(e) {
  if (e.target.closest('.gallery-nav')) return
  const t = e.touches[0]
  if (!t) return
  galleryTouchStartX = t.clientX
  galleryTouchStartY = t.clientY
  gallerySwipeTracking = true
}

function onGalleryTouchEnd(e) {
  if (!gallerySwipeTracking) return
  gallerySwipeTracking = false
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - galleryTouchStartX
  const dy = t.clientY - galleryTouchStartY
  if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy)) return
  // Deslizar para a esquerda → próxima; para a direita → anterior
  if (dx < 0) nextPhoto()
  else prevPhoto()
}

function onGalleryTouchCancel() {
  gallerySwipeTracking = false
}

let fullscreenTouchStartX = 0
let fullscreenTouchStartY = 0
let fullscreenSwipeTracking = false

function openFullscreen() {
  fullscreenOpen.value = true
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
    document.body.classList.add('facilidades-fullscreen-open')
  }
}

function closeFullscreen() {
  fullscreenOpen.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    document.body.classList.remove('facilidades-fullscreen-open')
  }
}

function onFullscreenTouchStart(e) {
  if (e.target.closest('.fullscreen-nav') || e.target.closest('.fullscreen-close')) return
  const t = e.touches[0]
  if (!t) return
  fullscreenTouchStartX = t.clientX
  fullscreenTouchStartY = t.clientY
  fullscreenSwipeTracking = true
}

function onFullscreenTouchEnd(e) {
  if (!fullscreenSwipeTracking) return
  fullscreenSwipeTracking = false
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - fullscreenTouchStartX
  const dy = t.clientY - fullscreenTouchStartY
  if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy)) return
  if (dx < 0) nextPhoto()
  else prevPhoto()
}

function onFullscreenTouchCancel() {
  fullscreenSwipeTracking = false
}

function onGlobalKeydown(e) {
  if (e.key === 'Escape' && fullscreenOpen.value) {
    closeFullscreen()
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', onGlobalKeydown)
}

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onGlobalKeydown)
  }
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    document.body.classList.remove('facilidades-fullscreen-open')
  }
})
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
      <div ref="galleryPanelRef" class="right-panel">
        <div
          class="gallery-wrapper"
          @touchstart.passive="onGalleryTouchStart"
          @touchend.passive="onGalleryTouchEnd"
          @touchcancel.passive="onGalleryTouchCancel"
        >
          <img
            :src="currentPhoto"
            :alt="selectedApartment.name"
            class="gallery-image"
            role="button"
            tabindex="0"
            aria-label="Abrir imagem em tela cheia"
            @click="openFullscreen"
            @keydown.enter.prevent="openFullscreen"
            @keydown.space.prevent="openFullscreen"
          >
          
          <button
            type="button"
            class="gallery-nav gallery-nav--prev"
            @click="prevPhoto"
            aria-label="Foto anterior"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            class="gallery-nav gallery-nav--next"
            @click="nextPhoto"
            aria-label="Próxima foto"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="fullscreenOpen"
        class="fullscreen-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Visualizador de imagens em tela cheia"
        @click.self="closeFullscreen"
        @touchstart.passive="onFullscreenTouchStart"
        @touchend.passive="onFullscreenTouchEnd"
        @touchcancel.passive="onFullscreenTouchCancel"
      >
        <button
          type="button"
          class="fullscreen-close"
          aria-label="Fechar tela cheia"
          @click="closeFullscreen"
        >
          ×
        </button>
        <img :src="currentPhoto" :alt="selectedApartment.name" class="fullscreen-image">
        <button
          type="button"
          class="fullscreen-nav fullscreen-nav--prev"
          aria-label="Foto anterior"
          @click="prevPhoto"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          class="fullscreen-nav fullscreen-nav--next"
          aria-label="Próxima foto"
          @click="nextPhoto"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.instalacoes-section {
  background: #f0e8e8;
  position: relative;
  z-index: 1;
  /* Menos espaço vertical para o bloco caber na janela; ainda reserva área do card de reserva */
  padding-top: clamp(8rem, 10vh + 4rem, 13rem);
  padding-bottom: clamp(5rem, 8vw, 8rem);
  /* Altura máxima da galeria: cabe na janela (barra fixa + margem) */
  --facilidades-gallery-h: max(300px, min(680px, calc(100svh - 10rem)));
}

.instalacoes-container {
  display: flex;
  align-items: stretch;
  height: var(--facilidades-gallery-h);
  max-height: var(--facilidades-gallery-h);
  min-height: 300px;
  max-width: 100%;
  margin: 0 auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

/* Left Panel */
.left-panel {
  flex: 0 0 40%;
  width: 40%;
  max-width: 40%;
  min-width: 0;
  min-height: 0;
  background: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  padding: 2rem 1.5rem;
  box-sizing: border-box;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.left-content {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.section-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  color: #000;
  margin-bottom: 1rem;
  line-height: 1.55;
  max-width: 100%;
}

.section-title {
  font-family: var(--font-serif);
  font-size: clamp(1.55rem, 2.6vw, 2.1rem);
  font-weight: 400;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: 1.35rem;
  max-width: 100%;
}

/* Room List */
.room-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

.room-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  width: 100%;
  box-sizing: border-box;
  padding: 1rem 0.75rem;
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
  width: clamp(96px, 32%, 140px);
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  flex-shrink: 0;
  border-radius: 4px;
}

.room-info {
  flex: 1;
  min-width: 0;
  text-align: left;
}

.room-name {
  font-family: var(--font-serif);
  font-size: 1.40rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.room-price {
  font-family: var(--font-sans);
  font-size: 1.08rem;
  color: #000;
  font-weight: 400;
  line-height: 1.55;
}

.room-price strong {
  color: var(--color-burgundy);
  font-weight: 600;
}

/* Right Panel - Gallery */
.right-panel {
  flex: 0 0 60%;
  width: 60%;
  max-width: 60%;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.gallery-wrapper {
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  width: 100%;
  position: relative;
  overflow: hidden;
  touch-action: manipulation;
}

/* Fora do fluxo: altura vem do wrapper (flex), não da imagem — evita cortar as setas no mobile */
.gallery-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.5s ease;
  z-index: 0;
  display: block;
  cursor: zoom-in;
}

.gallery-nav {
  --gallery-nav-btn: 50px;
  position: absolute;
  z-index: 2;
  width: var(--gallery-nav-btn);
  height: var(--gallery-nav-btn);
  padding: 0;
  margin: 0;
  background: rgba(255, 255, 255, 0.95);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  line-height: 1;
  color: var(--color-text);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease;
}

.gallery-nav > span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
  font-family: system-ui, -apple-system, sans-serif;
  font-weight: 300;
}

/* Agrupadas no canto inferior direito: anterior à esquerda da próxima */
.gallery-nav--prev {
  right: calc(1.25rem + var(--gallery-nav-btn) + 0.5rem);
  bottom: 1.25rem;
  left: auto;
}

.gallery-nav--next {
  right: 1.25rem;
  bottom: 1.25rem;
}

.gallery-nav:hover {
  background: var(--color-burgundy);
  color: white;
  transform: translateY(-2px);
}

.fullscreen-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.fullscreen-image {
  width: min(94vw, 1400px);
  height: min(90vh, 920px);
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}

.fullscreen-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10001;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fullscreen-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10000;
  width: 50px;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fullscreen-nav--prev {
  left: 0.9rem;
}

.fullscreen-nav--next {
  right: 0.9rem;
}

:global(body.facilidades-fullscreen-open .navbar) {
  display: none !important;
}

/* Mobile responsive */
@media (max-width: 1300px) {
  .instalacoes-section {
    padding: 2rem;
  }
  
  .instalacoes-section {
    --facilidades-gallery-h: max(260px, min(560px, calc(100svh - 9rem)));
  }

  .instalacoes-container {
    flex-direction: column;
    height: auto;
    max-height: none;
    min-height: 0;
    margin-top: clamp(5rem, 12vw, 10rem);
  }
  
  .left-panel {
    flex: none;
    width: 100%;
    max-width: 100%;
    max-height: none;
    overflow-y: visible;
    padding: 2.5rem 2rem;
  }
  
  .left-content {
    max-width: 100%;
    width: 100%;
    text-align: center;
  }

  .section-title {
    font-size: clamp(1.7rem, 5vw, 2.15rem);
    margin-bottom: 1.5rem;
  }

  .section-label {
    font-size: 0.88rem;
    letter-spacing: 0.18em;
  }
  
  .room-list {
    gap: 0;
  }
  
  .room-item {
    justify-content: flex-start;
    width: 100%;
    border-left: none;
    border-bottom: 1px solid #eee;
    padding: 1rem 0.25rem;
  }
  
  .room-item.active {
    border-left: none;
    border-bottom-color: var(--color-burgundy);
  }
  
  .room-info {
    text-align: left;
  }
  
  .right-panel {
    flex: none;
    width: 100%;
    max-width: 100%;
    height: var(--facilidades-gallery-h);
    min-height: var(--facilidades-gallery-h);
    max-height: var(--facilidades-gallery-h);
    scroll-margin-top: 5rem;
  }

  .gallery-wrapper {
    flex: 1 1 auto;
    min-height: 0;
    height: 100%;
    max-height: 100%;
  }
  
  .gallery-nav {
    --gallery-nav-btn: 44px;
    font-size: 1.5rem;
  }

  .gallery-nav--prev {
    right: calc(0.75rem + var(--gallery-nav-btn) + 0.5rem);
    bottom: 0.75rem;
  }

  .gallery-nav--next {
    right: 0.75rem;
    bottom: 0.75rem;
  }
}

@media (max-width: 480px) {
  .instalacoes-section {
    padding: 1.5rem;
    --facilidades-gallery-h: max(220px, min(480px, calc(100svh - 8rem)));
  }
  
  .left-panel {
    padding: 2rem 1.5rem;
  }
  
  .section-title {
    font-size: clamp(1.58rem, 5.8vw, 1.95rem);
  }

  .section-label {
    font-size: 0.8rem;
    letter-spacing: 0.14em;
  }
  
  .room-thumb {
    width: clamp(72px, 26%, 110px);
    height: auto;
    aspect-ratio: 4 / 3;
  }
  
  .room-name {
    font-size: 1.22rem;
  }

  .room-price {
    font-size: 1rem;
  }
  
  .right-panel {
    height: var(--facilidades-gallery-h);
    min-height: var(--facilidades-gallery-h);
    max-height: var(--facilidades-gallery-h);
  }

  .gallery-nav {
    --gallery-nav-btn: 42px;
    font-size: 1.4rem;
  }

  .gallery-nav--prev {
    right: calc(0.5rem + var(--gallery-nav-btn) + 0.5rem);
    bottom: 0.5rem;
  }

  .gallery-nav--next {
    right: 0.5rem;
    bottom: 0.5rem;
  }
}
</style>
