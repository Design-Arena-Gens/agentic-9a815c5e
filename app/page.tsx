import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🏪</span>
            <h1>Miscelánea La Esperanza</h1>
          </div>
          <nav className={styles.nav}>
            <a href="#inicio">Inicio</a>
            <a href="#productos">Productos</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className={styles.hero}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>Tu tienda de confianza en el barrio</h2>
          <p className={styles.heroSubtitle}>
            Encuentra todo lo que necesitas: abarrotes, bebidas, snacks y mucho más
          </p>
          <div className={styles.heroButtons}>
            <a href="#productos" className={styles.btnPrimary}>Ver Productos</a>
            <a href="#contacto" className={styles.btnSecondary}>Contáctanos</a>
          </div>
        </div>
      </section>

      {/* Productos Section */}
      <section id="productos" className={styles.products}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Nuestros Productos</h2>
          <div className={styles.productGrid}>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🛒</div>
              <h3>Abarrotes</h3>
              <p>Alimentos básicos, granos, enlatados y productos de despensa</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🥤</div>
              <h3>Bebidas</h3>
              <p>Refrescos, jugos, agua y bebidas energéticas</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🍿</div>
              <h3>Snacks</h3>
              <p>Botanas, dulces, galletas y chocolates</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🧹</div>
              <h3>Limpieza</h3>
              <p>Productos de aseo personal y limpieza del hogar</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🍞</div>
              <h3>Panadería</h3>
              <p>Pan fresco, tortillas y productos de panadería</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>❄️</div>
              <h3>Lácteos</h3>
              <p>Leche, quesos, yogurt y productos refrigerados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className={styles.services}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Servicios Adicionales</h2>
          <div className={styles.servicesList}>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>💳</span>
              <div>
                <h3>Pagos de Servicios</h3>
                <p>Agua, luz, teléfono e internet</p>
              </div>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📱</span>
              <div>
                <h3>Recargas Telefónicas</h3>
                <p>Todas las compañías disponibles</p>
              </div>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>📋</span>
              <div>
                <h3>Copias y Papelería</h3>
                <p>Impresiones, copias y útiles escolares</p>
              </div>
            </div>
            <div className={styles.serviceItem}>
              <span className={styles.serviceIcon}>🚚</span>
              <div>
                <h3>Entregas a Domicilio</h3>
                <p>Servicio rápido en la zona</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horarios */}
      <section className={styles.schedule}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Horarios de Atención</h2>
          <div className={styles.scheduleGrid}>
            <div className={styles.scheduleCard}>
              <h3>Lunes a Sábado</h3>
              <p className={styles.scheduleTime}>7:00 AM - 10:00 PM</p>
            </div>
            <div className={styles.scheduleCard}>
              <h3>Domingos y Festivos</h3>
              <p className={styles.scheduleTime}>8:00 AM - 9:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section id="contacto" className={styles.contact}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Contáctanos</h2>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <div>
                  <h3>Dirección</h3>
                  <p>Calle Principal #123, Colonia Centro</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <div>
                  <h3>Teléfono</h3>
                  <p>(55) 1234-5678</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📱</span>
                <div>
                  <h3>WhatsApp</h3>
                  <p>(55) 9876-5432</p>
                </div>
              </div>
            </div>
            <div className={styles.contactForm}>
              <form>
                <input type="text" placeholder="Nombre" className={styles.input} />
                <input type="email" placeholder="Email" className={styles.input} />
                <textarea placeholder="Mensaje" className={styles.textarea} rows={5}></textarea>
                <button type="submit" className={styles.btnSubmit}>Enviar Mensaje</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>
            <span className={styles.logoIcon}>🏪</span>
            <h3>Miscelánea La Esperanza</h3>
          </div>
          <p>&copy; 2024 Miscelánea La Esperanza. Todos los derechos reservados.</p>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
