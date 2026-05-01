<template>
  <footer id="contato" class="footer">
    <div class="footer-content">
      <h3 class="footer-logo">Villa Barong</h3>
      <p class="footer-tagline">Pousada & Refúgio</p>
      <div class="footer-divider"></div>
      <div class="footer-contact-intro">
        <span class="footer-contact-label">Contato</span>
        <p class="footer-contact-text">
          Fale com a gente pelos canais abaixo e acompanhe as novidades da pousada.
        </p>
      </div>

      <div class="footer-contact-grid">
        <a
          v-for="contact in clickableContacts"
          :key="contact.label"
          :href="contact.href"
          class="contact-card contact-card--link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${contact.label}: ${contact.value}`"
        >
          <img :src="contact.icon" :alt="contact.label" class="contact-icon">
          <div class="contact-copy">
            <span class="contact-label">{{ contact.label }}</span>
            <span class="contact-value">{{ contact.value }}</span>
          </div>
        </a>

        <div class="contact-card contact-card--static" aria-label="Email: contato@villabarong.com">
          <img src="/contact/mail.png" alt="Email" class="contact-icon">
          <div class="contact-copy">
            <span class="contact-label">Email</span>
            <span class="contact-value">contato@villabarong.com</span>
          </div>
        </div>
      </div>

      <p class="footer-copyright">© {{ currentYear }} Villa Barong. Todos os direitos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
const whatsappMessage = encodeURIComponent(
  'Olá, tudo bem? Gostaria de mais informações a respeito da pousada.'
)

const clickableContacts = [
  {
    label: 'WhatsApp',
    value: '+55 48 98869-7015',
    href: `https://wa.me/5548988697015?text=${whatsappMessage}`,
    icon: '/contact/whatsapp.png',
  },
  {
    label: 'Instagram',
    value: 'villa.barong',
    href: 'https://www.instagram.com/villa.barong',
    icon: '/contact/instagram.png',
  },
  {
    label: 'Facebook',
    value: 'Villa Barong',
    href: 'https://www.facebook.com/profile.php?id=61580331097440',
    icon: '/contact/facebook.png',
  },
]
</script>

<style scoped>
.footer {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #722F37 0%, #4A1F24 100%);
  text-align: center;
  color: var(--color-white);
}

.footer-content {
  max-width: 980px;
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
  margin: 0 auto 2rem;
}

.footer-contact-intro {
  max-width: 580px;
  margin: 0 auto 2rem;
}

.footer-contact-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 0.9rem;
}

.footer-contact-text {
  font-family: var(--font-sans);
  font-size: 0.98rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.78);
}

.footer-contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  text-align: left;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
}

.contact-card--link {
  text-decoration: none;
  color: inherit;
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}

.contact-card--link:hover {
  transform: translateY(-2px);
  background: rgba(255,255,255,0.14);
  border-color: rgba(212, 165, 116, 0.55);
}

.contact-card--static {
  opacity: 0.95;
}

.contact-icon {
  width: 30px;
  height: 30px;
  object-fit: contain;
  flex-shrink: 0;
}

.contact-copy {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.contact-label {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.72);
}

.contact-value {
  font-family: var(--font-sans);
  font-size: 1.02rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-white);
  word-break: break-word;
}

.footer-copyright {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  color: rgba(255,255,255,0.5);
}

@media (max-width: 768px) {
  .footer {
    padding: 3.5rem 1.5rem;
  }

  .footer-contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 0.95rem 1rem;
  }

  .contact-icon {
    width: 28px;
    height: 28px;
  }

  .contact-value {
    font-size: 0.98rem;
  }
}
</style>
