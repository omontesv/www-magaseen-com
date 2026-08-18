import * as Dialog from '@radix-ui/react-dialog'

import styles from './Overlay.module.css'

interface OverlayProps {
  className?: string
}

export function Overlay({
  className = '',
}: OverlayProps) {
  return (
    <Dialog.Overlay
      className={[
        styles.overlay,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}