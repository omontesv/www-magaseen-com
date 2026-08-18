import { Link } from 'react-router-dom'

import { Container } from '@/components/ui'

import { BrandLogo } from '../BrandLogo'

import styles from './StoreFooter.module.css'

export function StoreFooter() {
  const currentYear =
    new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div>
            <BrandLogo
              className={styles.logo}
            />

            <p className={styles.tagline}>
              Esenciales diseñados para
              proyectos creativos,
              publicitarios e industriales.
            </p>
          </div>

          <nav
            className={styles.navigation}
            aria-label="Navegación del pie"
          >
            <Link to="/tienda">
              Tienda
            </Link>

            <Link to="/servicios">
              Servicios
            </Link>

            <Link to="/favoritos">
              Favoritos
            </Link>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>
            © {currentYear} MAGASEEN.
          </p>

          <p>
            Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  )
}