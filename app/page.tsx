'use client'

import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Camera, Menu, MessageCircle, Moon, Phone, ShieldCheck, Sparkles, X } from 'lucide-react'

const lines = [
  { name: 'Brisa Caribeña', range: 'Esencial', image: '/linea_brisa_caribe.jpeg', description: 'Frescura y suavidad para todos los días.' },
  { name: 'Brisas de la Marina', range: 'Media', image: '/linea_brisas_marina.jpeg', description: 'Confort equilibrado que se adapta a tu ritmo.' },
  { name: 'Arrecife Real', range: 'Premium', image: '/linea_arrecife_real.jpg', description: 'La experiencia más sofisticada de descanso.' },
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

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [activePage, setActivePage] = useState('Inicio')
  const [config, setConfig] = useState({ measure: 'Queen', structure: 'Pocket', foam: 'D26 · Intermedia', casata: '4 cm', pillow: 'Sin pillow', fabric: 'Tela Jacquard', color: 'Marfil' })

  const navigate = (page: string) => { setActivePage(page); setMenuOpen(false); document.getElementById(page === 'Inicio' ? 'inicio' : page.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }) }
  const update = (key: keyof typeof config, value: string) => setConfig((current) => ({ ...current, [key]: value }))
  const whatsapp = () => {
    const text = `Hola Camacolchon, quiero cotizar un colchón personalizado:%0A%0A• Medida: ${config.measure}%0A• Estructura: ${config.structure}%0A• Espuma: ${config.foam}%0A• Capa de casata: ${config.casata}%0A• Pillow: ${config.pillow}%0A• Tela: ${config.fabric}%0A• Color: ${config.color}`
    window.open(`https://wa.me/573102808396?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('Inicio')} aria-label="Ir a inicio"><img className="brand-logo" src="/logo.png" alt="Camacolchon" /></button>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Navegación principal">
          {['Inicio', 'Líneas', 'Tecnología', 'Fabricación', 'Garantía', 'Contacto'].map((item) => <button key={item} className={activePage === item ? 'active' : ''} onClick={() => navigate(item)}>{item}</button>)}
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X /> : <Menu />}</button>
        <button className="quote-mini" onClick={() => setQuoteOpen(true)}>Cotiza ahora <ArrowRight size={16} /></button>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-content reveal">
          <p className="eyebrow"><Sparkles size={15} /> Descanso hecho a tu medida</p>
          <h1>El descanso que <em>tu cuerpo</em> estaba esperando.</h1>
          <p className="hero-copy">Diseñamos colchones personalizados que convierten cada noche en una experiencia de calma, soporte y bienestar.</p>
          <div className="hero-actions"><button className="button button-primary" onClick={() => setQuoteOpen(true)}>Cotizar mi colchón <ArrowRight size={17} /></button><button className="text-link" onClick={() => navigate('Líneas')}>Explorar líneas <ArrowRight size={16} /></button></div>
          <div className="hero-note"><div className="avatar-stack"><span>☺</span><span>✦</span><span>◌</span></div><span>Más de 2.000 personas duermen mejor cada noche</span></div>
        </div>
        <div className="hero-image-wrap"><img src="/hero-mattress.png" alt="Dormitorio sereno con un colchón Camacolchon" /><div className="hero-badge"><Moon size={18} /><span><strong>8.2 h</strong><small>de sueño profundo</small></span></div></div>
      </section>

      <section className="trust-strip"><div><ShieldCheck size={19} /><span>Garantía de hasta 10 años</span></div><div><Sparkles size={19} /><span>Fabricación 100% colombiana</span></div><div><MessageCircle size={19} /><span>Asesoría personalizada</span></div></section>

      <section id="líneas" className="section lines-section reveal"><div className="section-heading"><div><p className="eyebrow">Encuentra tu forma de descansar</p><h2>Líneas pensadas para <em>cada sueño</em></h2></div><button className="text-link" onClick={() => navigate('Líneas')}>Ver todas las líneas <ArrowRight size={16} /></button></div><div className="line-grid">{lines.map((line, index) => <article className={`line-card ${index === 1 ? 'featured' : ''}`} key={line.name}><div className="line-image"><img src={line.image} alt={`Colchón línea ${line.name}`} /><span className="range-tag">Gama {line.range}</span></div><div className="line-info"><h3>Línea {line.name}</h3><p>{line.description}</p><button className="circle-arrow" onClick={() => setQuoteOpen(true)} aria-label={`Cotizar ${line.name}`}><ArrowRight size={17} /></button></div></article>)}</div></section>

      <section id="tecnología" className="feature-section reveal"><div className="feature-visual"><div className="layer layer-one"></div><div className="layer layer-two"></div><div className="layer layer-three"></div><div className="layer-label"><span>02</span><strong>Confort<br />que respira</strong></div></div><div className="feature-copy"><p className="eyebrow">Tecnología Camacolchon</p><h2>Tu cuerpo sabe lo que necesita.</h2><p>Cada material está elegido para acompañar tu postura, regular la temperatura y liberar los puntos de presión. Una ingeniería invisible que se siente desde la primera noche.</p><div className="feature-list"><div><b>01</b><span><strong>Soporte inteligente</strong><small>La firmeza ideal para tu forma de dormir.</small></span></div><div><b>02</b><span><strong>Frescura natural</strong><small>Materiales que permiten que tu piel respire.</small></span></div><div><b>03</b><span><strong>Durabilidad real</strong><small>Calidad que se mantiene noche tras noche.</small></span></div></div><button className="button button-dark" onClick={() => navigate('Tecnología')}>Conoce nuestra tecnología <ArrowRight size={17} /></button></div></section>

      <section className="quote-banner reveal"><div><p className="eyebrow light">Promoción de temporada</p><h2>Tu mejor descanso<br /><em>comienza hoy.</em></h2><p>Hasta 20% de descuento en referencias seleccionadas + envío gratis.</p></div><button className="button button-light" onClick={() => setQuoteOpen(true)}>Quiero mi descuento <ArrowRight size={17} /></button></section>

      <section id="fabricación" className="section process-section reveal"><div className="section-heading"><div><p className="eyebrow">Hecho con intención</p><h2>Del taller a tu <em>habitación</em></h2></div><p className="heading-aside">Creemos que fabricar bien es una forma de cuidar. Por eso cada colchón pasa por manos expertas antes de llegar a ti.</p></div><div className="process-grid"><div><span>01</span><h3>Escuchamos</h3><p>Entendemos tus hábitos, tus necesidades y la manera en que tu cuerpo pide descansar.</p></div><div><span>02</span><h3>Diseñamos</h3><p>Combinamos materiales y capas para crear la sensación exacta que estás buscando.</p></div><div><span>03</span><h3>Entregamos</h3><p>Empacamos con cuidado y llevamos tu nuevo descanso hasta la puerta de tu casa.</p></div></div></section>

      <section id="garantía" className="guarantee-section reveal"><div><p className="eyebrow">Duerme tranquilo</p><h2>Tu descanso,<br /><em>nuestra promesa.</em></h2></div><div className="guarantee-card"><ShieldCheck size={30} /><h3>Garantía Camacolchon</h3><p>Estamos contigo después de la compra. Nuestros colchones cuentan con respaldo real y acompañamiento cercano.</p><button className="text-link" onClick={() => navigate('Garantía')}>Conocer la garantía <ArrowRight size={16} /></button></div></section>

      <section id="contacto" className="contact-section reveal"><div><p className="eyebrow">¿Hablamos?</p><h2>Tu próximo amanecer<br /><em>empieza con nosotros.</em></h2></div><div className="contact-actions"><p>Un asesor puede ayudarte a elegir el colchón perfecto para ti.</p><button className="button button-primary" onClick={whatsapp}><MessageCircle size={17} /> Escribir por WhatsApp</button><a href="tel:+573102808396"><Phone size={16} /> +57 310 280 8396</a></div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><button className="brand footer-logo" onClick={() => navigate('Inicio')}><img className="brand-logo" src="/logo.png" alt="Camacolchon" /></button><p>Descansa como mereces.<br />Despierta como quieres.</p><div className="socials"><a href="#instagram" aria-label="Instagram"><Camera size={17} /></a><a href="#facebook" aria-label="Facebook">f</a><a href="#tiktok" aria-label="TikTok">♪</a></div></div><div><h4>Explora</h4><button onClick={() => navigate('Líneas')}>Líneas</button><button onClick={() => navigate('Tecnología')}>Tecnología</button><button onClick={() => navigate('Fabricación')}>Fabricación</button></div><div><h4>Ayuda</h4><button onClick={() => navigate('Garantía')}>Garantía</button><button onClick={() => navigate('Contacto')}>Contacto</button><button>Preguntas frecuentes</button></div><div><h4>Visítanos</h4><p>Cra. 31 #4 CURVALITO<br />Santa Marta, Magdalena</p><a href="mailto:informacion@monfra.com.co">informacion@monfra.com.co</a></div></div><div className="footer-bottom"><span>© 2026 Camacolchon. Todos los derechos reservados.</span><span>Política de privacidad&nbsp;&nbsp;&nbsp; Términos y condiciones</span></div></footer>

      {quoteOpen && <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}><section className="quote-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setQuoteOpen(false)} aria-label="Cerrar"><X /></button><div className="modal-intro"><p className="eyebrow">Diseña tu descanso</p><h2>Arma tu <em>colchón ideal.</em></h2><p>Cuéntanos cómo quieres sentirlo y te enviaremos una cotización personalizada.</p></div><div className="config-grid">{Object.entries(options).map(([key, values]) => <label key={key}><span>{key === 'measure' ? 'Medida' : key === 'structure' ? 'Estructura' : key === 'foam' ? 'Espuma' : key === 'casata' ? 'Capa de casata' : key === 'pillow' ? 'Pillow' : key === 'fabric' ? 'Tipo de tela' : 'Color'}</span><div className="select-wrap"><select value={config[key as keyof typeof config]} onChange={(event) => update(key as keyof typeof config, event.target.value)}>{values.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={15} /></div></label>)}</div><div className="modal-footer"><div className="summary"><Check size={16} /><span>Tu configuración está lista<br /><small>Recibirás atención personalizada</small></span></div><button className="button button-primary" onClick={whatsapp}>Cotizar por WhatsApp <ArrowRight size={17} /></button></div></section></div>}
    </main>
  )
}
