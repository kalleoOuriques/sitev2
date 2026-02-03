<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const avaliacoes = ref([
  {
    id: 1,
    nome: 'Maria Silva',
    cidade: 'São Paulo, SP, Brasil',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Experiência incrível! O lugar é maravilhoso, a equipe super atenciosa e o café da manhã delicioso. Com certeza voltaremos!',
    data: 'Janeiro 2026'
  },
  {
    id: 2,
    nome: 'João Santos',
    cidade: 'Curitiba, PR, Brasil',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Melhor pousada da Praia do Rosa! Ambiente aconchegante, quartos impecáveis e uma vista de tirar o fôlego. Recomendo demais!',
    data: 'Dezembro 2025'
  },
  {
    id: 3,
    nome: 'Ana Costa',
    cidade: 'Porto Alegre, RS, Brasil',
    foto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Lugar perfeito para descansar! A pousada tem uma energia muito boa, os funcionários são muito simpáticos. Amamos!',
    data: 'Novembro 2025'
  },
  {
    id: 4,
    nome: 'Carlos Oliveira',
    cidade: 'Florianópolis, SC, Brasil',
    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Passamos nossa lua de mel aqui e foi simplesmente perfeito. Romântico, tranquilo e com uma estrutura impecável.',
    data: 'Outubro 2025'
  },
  {
    id: 5,
    nome: 'Fernanda Lima',
    cidade: 'Rio de Janeiro, RJ, Brasil',
    foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'A localização é privilegiada, pertinho da praia. O atendimento é excepcional e os quartos são muito confortáveis.',
    data: 'Setembro 2025'
  }
])

const currentIndex = ref(0)
const isTransitioning = ref(false)
let intervalId = null

const currentReview = computed(() => avaliacoes.value[currentIndex.value])

function nextSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value + 1) % avaliacoes.value.length
  setTimeout(() => (isTransitioning.value = false), 350)
}

function prevSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value - 1 + avaliacoes.value.length) % avaliacoes.value.length
  setTimeout(() => (isTransitioning.value = false), 350)
}

function goToSlide(index) {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = index
  setTimeout(() => (isTransitioning.value = false), 350)
}

function startAutoPlay() {
  intervalId = setInterval(() => nextSlide(), 5000)
}

function stopAutoPlay() {
  if (intervalId) clearInterval(intervalId)
}

onMounted(() => startAutoPlay())
onUnmounted(() => stopAutoPlay())
</script>

<template>
  <section id="avaliacoes" class="avaliacoes-section">
    <div class="section-content">
      <span class="section-label">O QUE DIZEM NOSSOS HÓSPEDES</span>
      <h2 class="section-title">Relatos</h2>
      <div class="section-divider"></div>

      <div class="review-shell">
        <button class="nav-btn prev" @click="prevSlide" :disabled="isTransitioning">
          <span aria-hidden="true">‹</span>
          <span class="sr-only">Avaliação anterior</span>
        </button>

        <article class="review-card" :class="{ transitioning: isTransitioning }">

          <div class="avatar-frame">
            <img :src="currentReview.foto" :alt="currentReview.nome" class="avatar-img" loading="lazy">
          </div>

          <h4 class="guest-name">{{ currentReview.nome }}</h4>
          <p class="guest-location">{{ currentReview.cidade }}</p>

          <p class="review-text">"{{ currentReview.texto }}"</p>
        </article>

        <button class="nav-btn next" @click="nextSlide" :disabled="isTransitioning">
          <span aria-hidden="true">›</span>
          <span class="sr-only">Próxima avaliação</span>
        </button>
      </div>
      <div class="carousel-dots">
        <button
          v-for="(_, index) in avaliacoes"
          :key="index"
          class="dot"
          :class="{ active: currentIndex === index }"
          @click="goToSlide(index)"
          :aria-label="`Ir para avaliação ${index + 1}`"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.avaliacoes-section {
  padding: 5rem 2rem;
  background: #f0e8e8;
  text-align: center;
  overflow: hidden;
}

.section-content {
  max-width: 1100px;
  margin: 0 auto;
  background-color: var(--color-white);
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(0, 0, 0, 0.06);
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
  margin: 0 auto 3rem;
}

.review-shell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.review-card {
  width: min(780px, 100%);
  padding: 2.5rem 2.5rem 2.25rem;
  position: relative;
}

/* sensação de "folha" */
.review-card::before {
  content: "";
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  pointer-events: none;
}

.review-card.transitioning {
  transform: scale(0.995);
  opacity: 0.92;
  transition: opacity 180ms ease, transform 180ms ease;
}

.review-header {
  margin-bottom: 1.5rem;
}

.review-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  color: var(--color-text);
  margin: 0 0 0.5rem;
}

.review-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 1.25rem 0 1.75rem;
}

.stars {
  display: inline-flex;
  gap: 4px;
}

.star {
  color: #f5c518;
  font-size: 1.3rem;
}

.review-date {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  color: var(--color-text-light);
}

.avatar-frame {
  width: 110px;
  height: 110px;
  border-radius: 999px;
  margin: 0 auto 1rem;
  padding: 6px;
  background: var(--color-white);
  border: 2px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.10);
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  object-fit: cover;
}

.guest-name {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-text);
  margin: 0 0 0.25rem;
}

.guest-location {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: var(--color-text-light);
  margin: 0 0 1.35rem;
}

.review-text {
  font-family: var(--font-sans);
  font-size: 1.08rem;
  color: var(--color-text);
  line-height: 1.9;
  margin: 0;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
  font-style: italic;
}

.nav-btn {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--color-white);
  border: 1px solid rgba(0, 0, 0, 0.08);
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 2rem;
  color: var(--color-text);
  transition: background 200ms ease, color 200ms ease, transform 200ms ease;
  flex-shrink: 0;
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
  margin-top: 2rem;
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
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 900px) {
  .review-shell {
    gap: 0.75rem;
  }

  .review-card {
    padding: 2rem 1.5rem 1.75rem;
  }

  .nav-btn {
    width: 46px;
    height: 46px;
    font-size: 1.6rem;
  }
}

@media (max-width: 520px) {
  .avaliacoes-section {
    padding: 3.5rem 1rem;
  }

  .review-title {
    font-size: 1.2rem;
  }

  .review-intro {
    font-size: 0.98rem;
  }

  .review-text {
    font-size: 1rem;
  }

  .avatar-frame {
    width: 96px;
    height: 96px;
  }
}
</style>
