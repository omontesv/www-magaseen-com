import styles from './Spinner.module.css'

interface SpinnerProps {
  label?: string
}

export function Spinner({
  label = 'Cargando',
}: SpinnerProps) {
  return (
    <span
      className={styles.spinner}
      role="status"
      aria-label={label}
    />
  )
}