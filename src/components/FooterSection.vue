<template>
  <footer class="footer">
    <div class="footer-content">
      <h3 class="footer-logo">Villa Barong</h3>
      <p class="footer-tagline">Pousada & Refúgio</p>
      <div class="footer-divider"></div>
      <p class="footer-copyright">© {{ currentYear }} Villa Barong. Todos os direitos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #722F37 0%, #4A1F24 100%);
  text-align: center;
  color: var(--color-white);
}

.footer-content {
  max-width: 600px;
  margin: 0 auto;
}

.footer-logo {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 400;
  margin-bottom: 0.25rem;
}

.footer-tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1rem;
  color: rgba(255,255,255,0.7);
  margin-bottom: 1.5rem;
}

.footer-divider {
  width: 40px;
  height: 1px;
  background: var(--color-accent);
  margin: 0 auto 1.5rem;
}

.footer-copyright {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  color: rgba(255,255,255,0.5);
}
</style>

