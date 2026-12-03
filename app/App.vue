<script lang="ts">
import { defineComponent } from 'vue'
import { ArrowRight, Camera, Check, ChevronDown, Menu, MessageCircle, Moon, Phone, ShieldCheck, Sparkles, X } from '@lucide/vue'

const lines = [
  { name: 'Brisa Caribeña', range: 'Esencial', image: '/linea_brisa_caribe.png', description: 'Frescura y suavidad para todos los días.' },
  { name: 'Brisas de la Marina', range: 'Media', image: '/linea_brisas_marina.png', description: 'Confort equilibrado que se adapta a tu ritmo.' },
  { name: 'Arrecife Real', range: 'Premium', image: '/linea_arrecife_real.png', description: 'La experiencia más sofisticada de descanso.' },
]

const options = {
  measure: ['Sencillo', 'Semidoble', 'Doble', 'Queen', 'King', 'Medida especial'],
  structure: ['Espuma', 'Resortado ortopédico', 'Resortado power coli', 'Pocket'],
  foam: ['D23 · Suave', 'D26 · Intermedia', 'D30 · Firme'],
  casata: ['3 cm', '4 cm', '5 cm'],
  pillow: ['Sin pillow', '2 cm', '3 cm', '4 cm', '5 cm'],
  fabric: ['Tela fría', 'Tela Jacquard', 'Tela satín'],
  color: ['Blanco', 'Marfil', 'Gris claro', 'Gris oscuro', 'Beige', 'Azul', 'Taupe', 'Negro'],
}

export default defineComponent({
  name: 'CamacolchonPage',
  components: { ArrowRight, Camera, Check, ChevronDown, Menu, MessageCircle, Moon, Phone, ShieldCheck, Sparkles, X },
  data() {
    return {
      lines,
      options,
      menuOpen: false,
      quoteOpen: false,
      activePage: 'Inicio',
      config: { measure: 'Queen', structure: 'Pocket', foam: 'D26 · Intermedia', casata: '4 cm', pillow: 'Sin pillow', fabric: 'Tela Jacquard', color: 'Marfil' },
    }
  },
  methods: {
    navigate(page: string) {
      this.activePage = page
      this.menuOpen = false
      document.getElementById(page === 'Inicio' ? 'inicio' : page.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    },
    whatsapp() {
      const text = `Hola Camacolchon, quiero cotizar un colchón personalizado:%0A%0A• Medida: ${this.config.measure}%0A• Estructura: ${this.config.structure}%0A• Espuma: ${this.config.foam}%0A• Capa de casata: ${this.config.casata}%0A• Pillow: ${this.config.pillow}%0A• Tela: ${this.config.fabric}%0A• Color: ${this.config.color}`
      window.open(`https://wa.me/573102808396?text=${text}`, '_blank', 'noopener,noreferrer')
    },
    fieldLabel(key: string) {
      const labels: Record<string, string> = { measure: 'Medida', structure: 'Estructura', foam: 'Espuma', casata: 'Capa de casata', pillow: 'Pillow', fabric: 'Tipo de tela', color: 'Color' }
      return labels[key] ?? key
    },
  },
})
</script>

<template>
  <main class="site-shell">
    <header class="topbar">
      <button class="brand" aria-label="Ir a inicio" @click="navigate('Inicio')"><span class="brand-mark">C</span><span>camacolchon</span></button>
      <nav class="nav" :class="{ 'nav-open': menuOpen }" aria-label="Navegación principal">
        <button v-for="item in ['Inicio', 'Líneas', 'Tecnología', 'Fabricación', 'Garantía', 'Contacto']" :key="item" :class="{ active: activePage === item }" @click="navigate(item)">{{ item }}</button>
      </nav>
      <button class="menu-toggle" aria-label="Abrir menú" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen"><X v-if="menuOpen" /><Menu v-else /></button>
      <button class="quote-mini" @click="quoteOpen = true">Cotiza ahora <ArrowRight :size="16" /></button>
    </header>

    <section id="inicio" class="hero">
      <div class="hero-content reveal">
        <p class="eyebrow"><Sparkles :size="15" /> Descanso hecho a tu medida</p>
        <h1>El descanso que <em>tu cuerpo</em> estaba esperando.</h1>
        <p class="hero-copy">Diseñamos colchones personalizados que convierten cada noche en una experiencia de calma, soporte y bienestar.</p>
        <div class="hero-actions"><button class="button button-primary" @click="quoteOpen = true">Cotizar mi colchón <ArrowRight :size="17" /></button><button class="text-link" @click="navigate('Líneas')">Explorar líneas <ArrowRight :size="16" /></button></div>
        <div class="hero-note"><div class="avatar-stack"><span>☺</span><span>✦</span><span>◌</span></div><span>Más de 2.000 personas duermen mejor cada noche</span></div>
      </div>
      <div class="hero-image-wrap"><img src="/hero-mattress.png" alt="Dormitorio sereno con un colchón Camacolchon"><div class="hero-badge"><Moon :size="18" /><span><strong>8.2 h</strong><small>de sueño profundo</small></span></div></div>
    </section>

    <section class="trust-strip"><div><ShieldCheck :size="19" /><span>Garantía de hasta 10 años</span></div><div><Sparkles :size="19" /><span>Fabricación 100% colombiana</span></div><div><MessageCircle :size="19" /><span>Asesoría personalizada</span></div></section>

    <section id="líneas" class="section lines-section reveal"><div class="section-heading"><div><p class="eyebrow">Encuentra tu forma de descansar</p><h2>Líneas pensadas para <em>cada sueño</em></h2></div><button class="text-link" @click="navigate('Líneas')">Ver todas las líneas <ArrowRight :size="16" /></button></div><div class="line-grid"><article v-for="(line, index) in lines" :key="line.name" class="line-card" :class="{ featured: index === 1 }"><div class="line-image"><img :src="line.image" :alt="`Colchón línea ${line.name}`"><span class="range-tag">Gama {{ line.range }}</span></div><div class="line-info"><h3>Línea {{ line.name }}</h3><p>{{ line.description }}</p><button class="circle-arrow" :aria-label="`Cotizar ${line.name}`" @click="quoteOpen = true"><ArrowRight :size="17" /></button></div></article></div></section>

    <section id="tecnología" class="feature-section reveal"><div class="feature-visual"><div class="layer layer-one"></div><div class="layer layer-two"></div><div class="layer layer-three"></div><div class="layer-label"><span>02</span><strong>Confort<br>que respira</strong></div></div><div class="feature-copy"><p class="eyebrow">Tecnología Camacolchon</p><h2>Tu cuerpo sabe lo que necesita.</h2><p>Cada material está elegido para acompañar tu postura, regular la temperatura y liberar los puntos de presión. Una ingeniería invisible que se siente desde la primera noche.</p><div class="feature-list"><div><b>01</b><span><strong>Soporte inteligente</strong><small>La firmeza ideal para tu forma de dormir.</small></span></div><div><b>02</b><span><strong>Frescura natural</strong><small>Materiales que permiten que tu piel respire.</small></span></div><div><b>03</b><span><strong>Durabilidad real</strong><small>Calidad que se mantiene noche tras noche.</small></span></div></div><button class="button button-dark" @click="navigate('Tecnología')">Conoce nuestra tecnología <ArrowRight :size="17" /></button></div></section>

    <section class="quote-banner reveal"><div><p class="eyebrow light">Promoción de temporada</p><h2>Tu mejor descanso<br><em>comienza hoy.</em></h2><p>Hasta 20% de descuento en referencias seleccionadas + envío gratis.</p></div><button class="button button-light" @click="quoteOpen = true">Quiero mi descuento <ArrowRight :size="17" /></button></section>

    <section id="fabricación" class="section process-section reveal"><div class="section-heading"><div><p class="eyebrow">Hecho con intención</p><h2>Del taller a tu <em>habitación</em></h2></div><p class="heading-aside">Creemos que fabricar bien es una forma de cuidar. Por eso cada colchón pasa por manos expertas antes de llegar a ti.</p></div><div class="process-grid"><div><span>01</span><h3>Escuchamos</h3><p>Entendemos tus hábitos, tus necesidades y la manera en que tu cuerpo pide descansar.</p></div><div><span>02</span><h3>Diseñamos</h3><p>Combinamos materiales y capas para crear la sensación exacta que estás buscando.</p></div><div><span>03</span><h3>Entregamos</h3><p>Empacamos con cuidado y llevamos tu nuevo descanso hasta la puerta de tu casa.</p></div></div></section>

    <section id="garantía" class="guarantee-section reveal"><div><p class="eyebrow">Duerme tranquilo</p><h2>Tu descanso,<br><em>nuestra promesa.</em></h2></div><div class="guarantee-card"><ShieldCheck :size="30" /><h3>Garantía Camacolchon</h3><p>Estamos contigo después de la compra. Nuestros colchones cuentan con respaldo real y acompañamiento cercano.</p><button class="text-link" @click="navigate('Garantía')">Conocer la garantía <ArrowRight :size="16" /></button></div></section>

    <section id="contacto" class="contact-section reveal"><div><p class="eyebrow">¿Hablamos?</p><h2>Tu próximo amanecer<br><em>empieza con nosotros.</em></h2></div><div class="contact-actions"><p>Un asesor puede ayudarte a elegir el colchón perfecto para ti.</p><button class="button button-primary" @click="whatsapp"><MessageCircle :size="17" /> Escribir por WhatsApp</button><a href="tel:+573102808396"><Phone :size="16" /> +57 310 280 8396</a></div></section>

    <footer class="footer"><div class="footer-main"><div class="footer-brand"><button class="brand footer-logo" @click="navigate('Inicio')"><span class="brand-mark">C</span><span>camacolchon</span></button><p>Descansa como mereces.<br>Despierta como quieres.</p><div class="socials"><a href="#instagram" aria-label="Instagram"><Camera :size="17" /></a><a href="#facebook" aria-label="Facebook">f</a><a href="#tiktok" aria-label="TikTok">♪</a></div></div><div><h4>Explora</h4><button @click="navigate('Líneas')">Líneas</button><button @click="navigate('Tecnología')">Tecnología</button><button @click="navigate('Fabricación')">Fabricación</button></div><div><h4>Ayuda</h4><button @click="navigate('Garantía')">Garantía</button><button @click="navigate('Contacto')">Contacto</button><button>Preguntas frecuentes</button></div><div><h4>Visítanos</h4><p>Calle 80 # 24-18<br>Bogotá, Colombia</p><a href="mailto:hola@camacolchon.co">hola@camacolchon.co</a></div></div><div class="footer-bottom"><span>© 2024 Camacolchon. Todos los derechos reservados.</span><span>Política de privacidad&nbsp;&nbsp;&nbsp; Términos y condiciones</span></div></footer>

    <div v-if="quoteOpen" class="modal-backdrop" @click="quoteOpen = false"><section class="quote-modal" @click.stop><button class="modal-close" aria-label="Cerrar" @click="quoteOpen = false"><X /></button><div class="modal-intro"><p class="eyebrow">Diseña tu descanso</p><h2>Arma tu <em>colchón ideal.</em></h2><p>Cuéntanos cómo quieres sentirlo y te enviaremos una cotización personalizada.</p></div><div class="config-grid"><label v-for="(values, key) in options" :key="key"><span>{{ fieldLabel(key) }}</span><div class="select-wrap"><select v-model="config[key]"><option v-for="value in values" :key="value">{{ value }}</option></select><ChevronDown :size="15" /></div></label></div><div class="modal-footer"><div class="summary"><Check :size="16" /><span>Tu configuración está lista<br><small>Recibirás atención personalizada</small></span></div><button class="button button-primary" @click="whatsapp">Cotizar por WhatsApp <ArrowRight :size="17" /></button></div></section></div>
  </main>
</template>
