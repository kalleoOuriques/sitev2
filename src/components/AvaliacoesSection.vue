<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const avaliacoes = ref([
  {
    id: 1,
    nome: 'Maria Silva',
    cidade: 'São Paulo, SP',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Experiência incrível! O lugar é maravilhoso, a equipe super atenciosa e o café da manhã delicioso. Com certeza voltaremos!',
    data: 'Janeiro 2026'
  },
  {
    id: 2,
    nome: 'João Santos',
    cidade: 'Curitiba, PR',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Melhor pousada da Praia do Rosa! Ambiente aconchegante, quartos impecáveis e uma vista de tirar o fôlego. Recomendo demais!',
    data: 'Dezembro 2025'
  },
  {
    id: 3,
    nome: 'Ana Costa',
    cidade: 'Porto Alegre, RS',
    foto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Lugar perfeito para descansar! A pousada tem uma energia muito boa, os funcionários são muito simpáticos. Amamos!',
    data: 'Novembro 2025'
  },
  {
    id: 4,
    nome: 'Carlos Oliveira',
    cidade: 'Florianópolis, SC',
    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'Passamos nossa lua de mel aqui e foi simplesmente perfeito. Romântico, tranquilo e com uma estrutura impecável.',
    data: 'Outubro 2025'
  },
  {
    id: 5,
    nome: 'Fernanda Lima',
    cidade: 'Rio de Janeiro, RJ',
    foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    nota: 5,
    texto: 'A localização é privilegiada, pertinho da praia. O atendimento é excepcional e os quartos são muito confortáveis.',
    data: 'Setembro 2025'
  }
])

const currentIndex = ref(0)
const isTransitioning = ref(false)
let intervalId = null

const visibleCards = ref([])

function updateVisibleCards() {
  const total = avaliacoes.value.length
  visibleCards.value = [
    avaliacoes.value[currentIndex.value],
    avaliacoes.value[(currentIndex.value + 1) % total],
    avaliacoes.value[(currentIndex.value + 2) % total]
  ]
}

function nextSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value + 1) % avaliacoes.value.length
  updateVisibleCards()
  setTimeout(() => {
    isTransitioning.value = false
  }, 500)
}

function prevSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = (currentIndex.value - 1 + avaliacoes.value.length) % avaliacoes.value.length
  updateVisibleCards()
  setTimeout(() => {
    isTransitioning.value = false
  }, 500)
}

function goToSlide(index) {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentIndex.value = index
  updateVisibleCards()
  setTimeout(() => {
    isTransitioning.value = false
  }, 500)
}

function startAutoPlay() {
  intervalId = setInterval(() => {
    nextSlide()
  }, 4000)
}

function stopAutoPlay() {
  if (intervalId) {
    clearInterval(intervalId)
  }
}

onMounted(() => {
  updateVisibleCards()
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<template>
  <section id="avaliacoes" class="avaliacoes-section">
    <div class="section-content">
      <span class="section-label">O QUE DIZEM NOSSOS HÓSPEDES</span>
      <h2 class="section-title">Avaliações</h2>
      <div class="section-divider"></div>
      
      <div class="carousel-container" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
        <button class="carousel-nav prev" @click="prevSlide">
          <span>‹</span>
        </button>
        
        <div class="cards-wrapper">
          <div 
            v-for="(avaliacao, index) in visibleCards" 
            :key="avaliacao.id"
            class="avaliacao-card"
            :class="{ 'card-center': index === 1 }"
          >
            <div class="card-header">
              <img :src="avaliacao.foto" :alt="avaliacao.nome" class="avatar-img">
              <div class="user-info">
                <h4 class="user-name">{{ avaliacao.nome }}</h4>
                <span class="user-city">{{ avaliacao.cidade }}</span>
              </div>
            </div>
            
            <div class="stars">
              <span v-for="n in avaliacao.nota" :key="n" class="star">★</span>
            </div>
            
            <p class="avaliacao-texto">"{{ avaliacao.texto }}"</p>
            
            <span class="avaliacao-data">{{ avaliacao.data }}</span>
          </div>
        </div>
        
        <button class="carousel-nav next" @click="nextSlide">
          <span>›</span>
        </button>
      </div>
      
      <div class="carousel-dots">
        <span 
          v-for="(_, index) in avaliacoes" 
          :key="index"
          class="dot"
          :class="{ active: currentIndex === index }"
          @click="goToSlide(index)"
        ></span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.avaliacoes-section {
  padding: 5rem 2rem;
  background: var(--color-cream);
  text-align: center;
  overflow: hidden;
}

.section-content {
  max-width: 1400px;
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
  margin: 0 auto 3rem;
}

.carousel-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

.cards-wrapper {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex: 1;
  padding: 1rem 0;
}

.avaliacao-card {
  background: var(--color-white);
  border-radius: 16px;
  padding: 2.5rem;
  width: 420px;
  flex-shrink: 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.5s ease;
  opacity: 0.7;
  transform: scale(0.95);
}

.avaliacao-card.card-center {
  opacity: 1;
  transform: scale(1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.avatar-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-burgundy);
  flex-shrink: 0;
}

.user-info {
  text-align: left;
}

.user-name {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-text);
  margin-bottom: 0.25rem;
}

.user-city {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  color: var(--color-text-light);
}

.stars {
  margin-bottom: 1.25rem;
  text-align: left;
}

.star {
  color: #f5c518;
  font-size: 1.3rem;
  margin-right: 3px;
}

.avaliacao-texto {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  color: var(--color-text);
  line-height: 1.8;
  text-align: left;
  margin-bottom: 1.25rem;
  font-style: italic;
}

.avaliacao-data {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  color: var(--color-text-light);
  display: block;
  text-align: left;
}

.carousel-nav {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--color-white);
  border: 1px solid #eee;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  color: var(--color-text);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.carousel-nav:hover {
  background: var(--color-burgundy);
  color: white;
  border-color: var(--color-burgundy);
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot:hover {
  background: #bbb;
}

.dot.active {
  background: var(--color-burgundy);
  transform: scale(1.2);
}

@media (max-width: 1300px) {
  .cards-wrapper {
    gap: 1rem;
  }
  
  .avaliacao-card {
    width: 350px;
    padding: 2rem;
  }
  
  .avatar-img {
    width: 70px;
    height: 70px;
  }
}

@media (max-width: 1100px) {
  .avaliacao-card {
    width: 320px;
    padding: 1.75rem;
  }
}

@media (max-width: 900px) {
  .avaliacao-card:not(.card-center) {
    display: none;
  }
  
  .avaliacao-card.card-center {
    width: 100%;
    max-width: 450px;
    padding: 2rem;
  }
  
  .avatar-img {
    width: 75px;
    height: 75px;
  }
  
  .carousel-nav {
    width: 45px;
    height: 45px;
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .avaliacoes-section {
    padding: 3rem 1rem;
  }
  
  .carousel-container {
    gap: 0.5rem;
  }
  
  .avaliacao-card.card-center {
    padding: 1.5rem;
  }
  
  .avatar-img {
    width: 65px;
    height: 65px;
  }
  
  .user-name {
    font-size: 1.1rem;
  }
  
  .avaliacao-texto {
    font-size: 0.95rem;
  }
  
  .carousel-nav {
    width: 38px;
    height: 38px;
    font-size: 1.25rem;
  }
}
</style>

