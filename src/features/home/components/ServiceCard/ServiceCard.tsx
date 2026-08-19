import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import type { HomeService } from '../../data/services.data'

import styles from './ServiceCard.module.css'

interface ServiceCardProps {
  service: HomeService
}

export function ServiceCard({
  service,
}: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.number}>
          {service.number}
        </span>

        <FiArrowUpRight
          className={styles.icon}
          aria-hidden="true"
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>
          {service.title}
        </h3>

        <p className={styles.description}>
          {service.description}
        </p>
      </div>

      <Link
        to={service.href}
        className={styles.link}
        aria-label={`Conocer servicio de ${service.title}`}
      >
        Conocer servicio

        <FiArrowUpRight
          aria-hidden="true"
        />
      </Link>
    </article>
  )
}