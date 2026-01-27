<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const logoSrc = ref('/logo.png')

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav class="navbar" :class="{ 'navbar-scrolled': isScrolled }">
    <div class="navbar-container">
      <!-- Left menu items -->
      <ul class="navbar-menu navbar-menu-left">
        <li><a href="#home" class="navbar-link active">Home</a></li>
        <li><a href="#disponibilidade" class="navbar-link">Disponibilidade</a></li>
      </ul>
      
      <!-- Center logo -->
      <a href="#" class="navbar-logo">
        <img 
          :src="logoSrc" 
          alt="Villa Barong" 
          class="navbar-logo-img"
          @error="$event.target.style.display='none'"
        >
        <span class="navbar-logo-placeholder">VB</span>
      </a>
      
      <!-- Right menu items -->
      <ul class="navbar-menu navbar-menu-right">
        <li><a href="#facilidades" class="navbar-link">Instalações</a></li>
        <li><a href="#localizacao" class="navbar-link">Localização</a></li>
      </ul>
      
      <!-- Mobile toggle -->
      <button class="navbar-toggle" @click="toggleMobileMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <!-- Mobile Menu -->
    <div class="mobile-menu" :class="{ 'mobile-menu-open': mobileMenuOpen }">
      <a href="#home" class="mobile-link" @click="closeMobileMenu">Home</a>
      <a href="#disponibilidade" class="mobile-link" @click="closeMobileMenu">Disponibilidade</a>
      <a href="#facilidades" class="mobile-link" @click="closeMobileMenu">Instalações</a>
      <a href="#localizacao" class="mobile-link" @click="closeMobileMenu">Localização</a>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.25rem 2rem;
  transition: all 0.3s ease;
}

.navbar-scrolled {
  background: rgba(114, 47, 55, 0.98);
  padding: 0.75rem 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3rem;
}

.navbar-logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}

.navbar-logo-img {
  height: 60px;
  width: auto;
  object-fit: contain;
}

.navbar-logo-placeholder {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  color: var(--color-white);
  letter-spacing: 0.02em;
  padding: 0.5rem 1rem;
  border: 2px solid rgba(255,255,255,0.5);
  border-radius: 4px;
}

.navbar-menu {
  display: flex;
  list-style: none;
  gap: 2.5rem;
}

.navbar-menu-left {
  justify-content: flex-end;
}

.navbar-menu-right {
  justify-content: flex-start;
}

.navbar-link {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.8);
  text-decoration: none;
  transition: color 0.3s ease;
  position: relative;
  white-space: nowrap;
}

.navbar-link:hover,
.navbar-link.active {
  color: var(--color-accent);
}

.navbar-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--color-accent);
  transition: width 0.3s ease;
}

.navbar-link:hover::after,
.navbar-link.active::after {
  width: 100%;
}

.navbar-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 5px;
  cursor: pointer;
  position: absolute;
  right: 2rem;
}

.navbar-toggle span {
  width: 24px;
  height: 2px;
  background: var(--color-white);
  transition: all 0.3s ease;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  padding: 0;
  background: rgba(114, 47, 55, 0.98);
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease, padding 0.3s ease;
}

.mobile-menu-open {
  max-height: 300px;
  padding: 1rem 2rem 1.5rem;
}

.mobile-link {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.8);
  text-decoration: none;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  transition: color 0.3s ease;
}

.mobile-link:hover {
  color: var(--color-accent);
}

@media (max-width: 900px) {
  .navbar-menu {
    display: none;
  }

  .navbar-toggle {
    display: flex;
  }

  .mobile-menu {
    display: flex;
  }
  
  .navbar-container {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 1rem;
  }

  .navbar-logo-placeholder {
    font-size: 1.4rem;
  }
  
  .navbar-toggle {
    right: 1rem;
  }
}
</style>
