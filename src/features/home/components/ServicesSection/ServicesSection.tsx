import { Container } from '@/components/ui'

import { HOME_SERVICES } from '../../data/services.data'
import { ServiceCard } from '../ServiceCard'

import styles from './ServicesSection.module.css'

export function ServicesSection() {
  return (
    <section
      className={styles.section}
      aria-labelledby="services-title"
    >
      <Container>
        <header className={styles.header}>
          <div className={styles.label}>
            <span>02</span>
            <p>SERVICIOS</p>
          </div>

          <div>
            <h2
              id="services-title"
              className={styles.title}
            >
              De la idea
              <br />
              a la prenda.
            </h2>

            <p className={styles.intro}>
              Soluciones para desarrollar,
              producir y personalizar proyectos
              con una misma dirección.
            </p>
          </div>
        </header>

        <div className={styles.grid}>
          {HOME_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}