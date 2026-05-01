<template>
  <div class="places">
    <div class="places-carousel">
      <div
        v-if="!isMobileCarousel"
        class="places-grid places-grid--carousel"
        :class="{ transitioning: isTransitioning }"
      >
        <article v-for="place in currentPage" :key="place.name" class="place-card">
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

      <article
        v-else
        class="place-card place-card--single"
        :class="{ transitioning: isTransitioning }"
      >
        <div class="place-avatar">
          <img
            v-if="currentPlace.image"
            :src="currentPlace.image"
            :alt="`Logo ou foto de ${currentPlace.name}`"
            loading="lazy"
          />
          <div v-else class="place-fallback" aria-hidden="true"></div>
        </div>

        <h3 class="place-name"><strong>{{ currentPlace.name }}</strong></h3>
        <p class="place-category">{{ currentPlace.category }}</p>
        <p class="place-distance">{{ currentPlace.distance }}</p>
      </article>

      <div class="carousel-controls">
        <button type="button" class="nav-btn prev" :disabled="isTransitioning" @click="prevSlide">
          <span aria-hidden="true">‹</span>
          <span class="sr-only">Local anterior</span>
        </button>
        <div class="carousel-dots">
          <button
            v-for="(_, index) in placePages"
            :key="index"
            type="button"
            class="dot"
            :class="{ active: currentPageIndex === index }"
            :aria-label="`Ir para local ${index + 1}`"
            @click="goToSlide(index)"
          />
        </div>
        <button type="button" class="nav-btn next" :disabled="isTransitioning" @click="nextSlide(false)">
          <span aria-hidden="true">›</span>
          <span class="sr-only">Próximo local</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  places: {
    type: Array,
    default: () => [],
  },
})

const MOBILE_BREAKPOINT = '(max-width: 768px)'

function getIsMobileCarousel() {
  if (typeof window === 'undefined') return false
  return window.matchMedia(MOBILE_BREAKPOINT).matches
}

const isMobileCarousel = ref(getIsMobileCarousel())
const currentPageIndex = ref(0)
const isTransitioning = ref(false)

let intervalId = null
let removeMqListener = null

const MOBILE_AUTOPLAY_MS = 2000
const DESKTOP_AUTOPLAY_MS = MOBILE_AUTOPLAY_MS * 2.5

const pageSize = computed(() => (isMobileCarousel.value ? 1 : 3))

const placePages = computed(() => {
  const pages = []

  for (let index = 0; index < props.places.length; index += pageSize.value) {
    pages.push(props.places.slice(index, index + pageSize.value))
  }

  return pages
})

const currentPage = computed(() => {
  if (!placePages.value.length) return []
  return placePages.value[Math.min(currentPageIndex.value, placePages.value.length - 1)] ?? placePages.value[0]
})

const currentPlace = computed(() => {
  return currentPage.value[0] ?? {}
})

watch(
  [() => props.places.length, pageSize],
  () => {
    if (placePages.value.length && currentPageIndex.value >= placePages.value.length) {
      currentPageIndex.value = 0
    }
    if (!placePages.value.length) {
      currentPageIndex.value = 0
    }
  }
)

function nextSlide(isAutomatic = false) {
  if (!placePages.value.length || isTransitioning.value) return
  isTransitioning.value = true
  currentPageIndex.value = (currentPageIndex.value + 1) % placePages.value.length
  setTimeout(() => {
    isTransitioning.value = false
  }, 350)
  if (!isAutomatic) startAutoPlay()
}

function prevSlide() {
  if (!placePages.value.length || isTransitioning.value) return
  isTransitioning.value = true
  currentPageIndex.value =
    (currentPageIndex.value - 1 + placePages.value.length) % placePages.value.length
  setTimeout(() => {
    isTransitioning.value = false
  }, 350)
  startAutoPlay()
}

function goToSlide(index) {
  if (!placePages.value.length || isTransitioning.value) return
  if (index === currentPageIndex.value) return
  isTransitioning.value = true
  currentPageIndex.value = index
  setTimeout(() => {
    isTransitioning.value = false
  }, 350)
  startAutoPlay()
}

function startAutoPlay() {
  stopAutoPlay()
  if (!placePages.value.length) return
  const autoplayMs = isMobileCarousel.value ? MOBILE_AUTOPLAY_MS : DESKTOP_AUTOPLAY_MS
  intervalId = setInterval(() => nextSlide(true), autoplayMs)
}

function stopAutoPlay() {
  if (intervalId != null) {
    clearInterval(intervalId)
    intervalId = null
  }
}

function bindMediaQuery() {
  if (typeof window === 'undefined') return
  const mq = window.matchMedia(MOBILE_BREAKPOINT)
  const apply = () => {
    isMobileCarousel.value = mq.matches
    if (currentPageIndex.value >= placePages.value.length) {
      currentPageIndex.value = 0
    }
    startAutoPlay()
  }
  apply()
  mq.addEventListener('change', apply)
  removeMqListener = () => mq.removeEventListener('change', apply)
}

onMounted(() => {
  bindMediaQuery()
})

onUnmounted(() => {
  stopAutoPlay()
  removeMqListener?.()
})
</script>

<style scoped>
.places {
  max-width: 1200px;
  margin: 0 auto;
}

.places-grid {
  display: grid;
  gap: 2.5rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.places-grid--carousel {
  min-height: 18rem;
  align-items: start;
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

.place-card--single {
  max-width: 320px;
  margin: 0 auto;
}

.place-card--single:hover {
  transform: none;
}

.place-card.transitioning {
  transform: scale(0.995);
  opacity: 0.92;
  transition: opacity 180ms ease, transform 180ms ease;
}

.places-carousel {
  overflow: hidden;
}

.places-grid.transitioning {
  opacity: 0.92;
  transform: scale(0.995);
  transition: opacity 180ms ease, transform 180ms ease;
}

.place-avatar {
  width: 140px;
  height: 140px;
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
  font-size: 1.5rem;
  color: var(--color-text);
  margin: 0 0 0.5rem;
  line-height: 1.3;
}

.place-category {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: var(--color-text-light);
  margin: 0 0 0.9rem;
}

.place-distance {
  font-family: var(--font-sans);
  font-size: 1rem;
  color: var(--color-text);
  font-weight: 600;
  margin: 0;
}

.nav-btn {
  position: relative;
  width: 54px;
  height: 54px;
  padding: 0;
  margin: 0;
  border-radius: 50%;
  background: var(--color-white);
  border: 1px solid rgba(0, 0, 0, 0.08);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  line-height: 1;
  color: var(--color-text);
  transition: background 200ms ease, color 200ms ease, transform 200ms ease;
  flex-shrink: 0;
}

.nav-btn > span[aria-hidden="true"] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
  font-family: system-ui, -apple-system, sans-serif;
  font-weight: 300;
}

.nav-btn.prev > span[aria-hidden="true"] {
  transform: translateX(-0.06em);
}

.nav-btn.next > span[aria-hidden="true"] {
  transform: translateX(0.06em);
}

.nav-btn:hover {
  background: var(--color-burgundy);
  color: var(--color-white);
  transform: translateY(-1px);
}

.nav-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.carousel-controls {
  margin-top: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: #ddd;
  cursor: pointer;
  transition: transform 200ms ease, background 200ms ease;
}

.dot:hover {
  background: #bbb;
}

.dot.active {
  background: var(--color-burgundy);
  transform: scale(1.25);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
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

  .nav-btn {
    width: 46px;
    height: 46px;
    font-size: 1.6rem;
  }

  .carousel-controls {
    gap: 0.75rem;
  }
}
</style>
