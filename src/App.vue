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
    <FacilidadesSection />
    <LocalizacaoSection />
    <AvaliacoesSection />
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

</style>
