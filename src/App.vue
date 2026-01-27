<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import BookingCard from './components/BookingCard.vue'
import FacilidadesSection from './components/FacilidadesSection.vue'
import LocalizacaoSection from './components/LocalizacaoSection.vue'
import AboutSection from './components/AboutSection.vue'
import AvaliacoesSection from './components/AvaliacoesSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div class="app">
    <Navbar />
    <HeroSection />
    <BookingCard />
    
    <div class="section-spacer"></div>
    
    <FacilidadesSection />
    
    <div class="section-spacer"></div>
    
    <LocalizacaoSection />
    
    <div class="section-spacer"></div>
    
    <AvaliacoesSection />
    
    <div class="section-spacer"></div>
    
    <AboutSection />
    
    <FooterSection />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

.section-spacer {
  height: 160px;
  background: #c9c4c4;
}

@media (max-width: 768px) {
  .section-spacer {
    height: 120px;
  }
}
</style>
