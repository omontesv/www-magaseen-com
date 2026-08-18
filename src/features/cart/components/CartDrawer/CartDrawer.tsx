import { FiShoppingBag } from 'react-icons/fi'

import {
  Button,
  Drawer,
} from '@/components/ui'

import styles from './CartDrawer.module.css'

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartDrawer({
  open,
  onOpenChange,
}: CartDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="Tu carrito"
      description="Productos seleccionados."
      side="right"
      size="md"
      footer={
        <Button
          fullWidth
          disabled
        >
          Ir al checkout
        </Button>
      }
    >
      <div className={styles.empty}>
        <div className={styles.iconContainer}>
          <FiShoppingBag
            size={24}
            aria-hidden="true"
          />
        </div>

        <h3 className={styles.title}>
          Tu carrito está vacío
        </h3>

        <p className={styles.description}>
          Explora nuestra colección y
          agrega tus productos favoritos.
        </p>
      </div>
    </Drawer>
  )
}