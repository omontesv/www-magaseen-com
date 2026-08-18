import { Link } from 'react-router-dom'

import styles from './BrandLogo.module.css'

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({
  className = '',
}: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="MAGASEEN — Inicio"
      className={[
        styles.logo,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.name}>
        MAGASEEN
      </span>

      <span className={styles.domain}>
        .MX
      </span>
    </Link>
  )
}