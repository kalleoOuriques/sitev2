<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const avaliacoes = ref([
  {
    id: 1,
    nome: 'Alice',
    cidade: 'Rio Grande do Sul, Brasil',
    foto: '/guests/alice.jpg',
    texto: 'Experiência impecável! O ambiente é extremamente acolhedor, com um cuidado nítido em cada detalhe. O espaço estava impecável na limpeza e organização, o que fez com que nos sentíssemos em casa desde o primeiro minuto.​Além disso, a descrição do anúncio é fiel à realidade, o que você vê nas fotos é exatamente o que encontra ao chegar.​Um agradecimento especial ao Kalleo e seus pais, que foram anfitriões fantásticos, sempre prestativos e gentis.',
    data: 'Março 2026'
  },
  {
    id: 2,
    nome: 'Jamie',
    cidade: 'Austrália',
    foto: '/guests/jamie.jpg',
    texto: 'The entire family was so helpful and kind super responsive to everything we needed helped us a lot!!! the place was beautiful highly recommended staying here!!!',
    data: 'Janeiro 2026'
  },
  {
    id: 3,
    nome: 'Alejandra',
    cidade: 'Chile',
    foto: '/guests/alejandra.jpg',
    texto: 'Lugar precioso, con una vista increíble! Lo tiene todo! Queda cerca del centrihno y está super equipado. Puntos especiales a los dueños que nos atendieron muy bien, sobretodo porque íbamos con niños.',
    data: 'Fevereiro 2026'
  },
  {
    id: 4,
    nome: 'Lisiane',
    cidade: 'Santa Catarina, Brasil',
    foto: '/guests/lisiane.jpg',
    texto: 'Desde antes da chegada fomos muito bem atendidos. Na chegada o acolhimento foi surpreendente. O lugar é bonito, instalações novas e bem cuidadas. Tudo muito limpo, desde as camas, banheiro e cozinha até a piscina e áreas de uso comum. Parabéns Kalleo e família, e muito obrigada. Voltaremos sempre!',
    data: 'Fevereiro 2026'
  },
  {
    id: 5,
    nome: 'Fernanda Lima',
    cidade: 'Argentina',
    foto: '/guests/lelia.jpg',
    texto: 'La Estancia en Villa Barong, fue muy linda. Los anfitriones fueron muy cordiales y siempre dispuestos a resolvernos todo lo necesario. Volveremos y lo recomiendo',
    data: 'Setembro 2025'
  },
  {
    id: 6,
    nome: 'Dave',
    cidade: 'Estados Unidos',
    foto: '/guests/dave.jpg',
    texto: 'My friends and I really enjoyed our stay at Kalleo’s place. The home was comfortable, convenient, and exactly what we needed for our trip. Kalleo was extremely responsive and always ready to help whenever we had a question. We’d happily stay here again.',
    data: 'Setembro 2025'
  },
  {
    id: 7,
    nome: 'Eduardo',
    cidade: 'Santa Catarina, Brasil',
    foto: '/guests/eduardo.jpg',
    texto: 'Anfitriões muito receptivos e flexíveis, foram extremamente queridos. Acomodação muito confortável, atendeu tranquilamente as nossas necessidades, considerando que estávamos em 4 pessoas. A localização é ótima e extremamente perto do centrinho, podendo fazer praticamente tudo a pé durante nossa estadia. Sem dúvidas, um bom lugar para ficar no Rosa.',
    data: 'Janeiro 2026'
  },
  {
    id: 8,
    nome: 'Lia Fernanda',
    cidade: 'Santa Catarina, Brasil',
    foto: '/guests/lia.jpg',
    texto: 'A estadia foi excelente. Estava tudo limpo e organizado para nos receber, e a localização é ótima! Comunicação boa e rápida com os anfitriões. Certamente voltarei qdo vier para o Rosa. Parabéns para a família que zela muito por esse lugar!',
    data: 'Fevereiro 2026'
  },


])

const currentIndex = ref(0)
const isTransitioning = ref(false)
let intervalId = null

/** Intervalo completo entre trocas automáticas (ms). Reinicia após clique manual. */
const AUTOPLAY_MS = 15000

const currentReview = computed(() => avaliacoes.value[currentIndex.value])

function nextSlide(isAutomatic = false) {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value + 1) % avaliacoes.value.length
  setTimeout(() => (isTransitioning.value = false), 350)
  if (!isAutomatic) startAutoPlay()
}

function prevSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value - 1 + avaliacoes.value.length) % avaliacoes.value.length
  setTimeout(() => (isTransitioning.value = false), 350)
  startAutoPlay()
}

function goToSlide(index) {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = index
  setTimeout(() => (isTransitioning.value = false), 350)
  startAutoPlay()
}

function startAutoPlay() {
  stopAutoPlay()
  intervalId = setInterval(() => nextSlide(true), AUTOPLAY_MS)
}

function stopAutoPlay() {
  if (intervalId != null) {
    clearInterval(intervalId)
    intervalId = null
  }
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

      <div class="reviews-carousel">
        <button class="nav-btn prev reviews-carousel__prev" @click="prevSlide" :disabled="isTransitioning">
          <span aria-hidden="true">‹</span>
          <span class="sr-only">Avaliação anterior</span>
        </button>
        <div class="review-shell reviews-carousel__shell">
          <article class="review-card" :class="{ transitioning: isTransitioning }">

            <div class="avatar-frame">
              <img :src="currentReview.foto" :alt="currentReview.nome" class="avatar-img" loading="lazy">
            </div>

            <h4 class="guest-name">{{ currentReview.nome }}</h4>
            <p class="guest-location">{{ currentReview.cidade }}</p>

            <div class="review-text-holder">
              <p class="review-text">"{{ currentReview.texto }}"</p>
            </div>
          </article>
        </div>
        <button class="nav-btn next reviews-carousel__next" @click="nextSlide()" :disabled="isTransitioning">
          <span aria-hidden="true">›</span>
          <span class="sr-only">Próxima avaliação</span>
        </button>
        <div class="carousel-dots reviews-carousel__dots">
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

.reviews-carousel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  column-gap: 0.75rem;
  row-gap: 1rem;
  align-items: center;
  grid-template-areas:
    "prev shell next"
    "dots dots dots";
}

.reviews-carousel__prev {
  grid-area: prev;
}

.reviews-carousel__shell {
  grid-area: shell;
  min-width: 0;
}

.reviews-carousel__next {
  grid-area: next;
}

.reviews-carousel__dots {
  grid-area: dots;
  justify-self: center;
}

.review-shell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  width: 100%;
}

.review-card {
  --review-card-height: 36rem;
  width: min(860px, 100%);
  height: var(--review-card-height);
  min-height: var(--review-card-height);
  max-height: var(--review-card-height);
  padding: 2.5rem 2.5rem 2.25rem;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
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
  width: 150px;
  height: 150px;
  border-radius: 999px;
  margin: 0 auto 1rem;
  padding: 8px;
  background: var(--color-white);
  border: 2px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.10);
  flex-shrink: 0;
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
  flex-shrink: 0;
}

.guest-location {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: var(--color-text-light);
  margin: 0 0 0.75rem;
  flex-shrink: 0;
}

/* Área flexível: texto centralizado no espaço (vertical e horizontal); rolagem se passar do tamanho */
.review-text-holder {
  flex: 1 1 auto;
  min-height: 0;
  align-self: stretch;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  box-sizing: border-box;
  padding-right: 4px;
}

.review-text-holder::-webkit-scrollbar {
  width: 6px;
}

.review-text-holder::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

.review-text {
  font-family: var(--font-sans);
  font-size: 1.08rem;
  color: var(--color-text);
  line-height: 1.9;
  margin: 0;
  width: 100%;
  max-width: 100%;
  font-style: italic;
  text-align: center;
  text-wrap: balance;
  box-sizing: border-box;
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

/* Um único elemento no fluxo centralizado; .sr-only fica fora do layout (absolute) */
.nav-btn > span[aria-hidden="true"] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
  font-family: system-ui, -apple-system, sans-serif;
  font-weight: 300;
}

/* Ajuste óptico: ‹ › costumam parecer deslocados no círculo */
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
    gap: 0;
  }

  .review-card {
    --review-card-height: 33rem;
    padding: 2rem 1.5rem 1.75rem;
  }

  .nav-btn {
    width: 46px;
    height: 46px;
    font-size: 1.6rem;
  }
}

@media (max-width: 768px) {
  .reviews-carousel {
    grid-template-columns: auto 1fr auto;
    column-gap: 0.5rem;
    grid-template-areas:
      "shell shell shell"
      "prev dots next";
  }
}

@media (max-width: 520px) {
  .avaliacoes-section {
    padding: 3.5rem 1rem;
  }

  .review-card {
    --review-card-height: 29rem;
    padding: 1.5rem 1rem 1.25rem;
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
    width: 120px;
    height: 120px;
  }
}
</style>
