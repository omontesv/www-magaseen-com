import { FiSearch } from 'react-icons/fi'

import {
  Drawer,
  Input,
} from '@/components/ui'

import styles from './SearchDrawer.module.css'

interface SearchDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDrawer({
  open,
  onOpenChange,
}: SearchDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="Buscar"
      description="Encuentra productos MAGASEEN."
      side="right"
      size="md"
    >
      <div className={styles.search}>
        <FiSearch
          className={styles.icon}
          aria-hidden="true"
        />

        <Input
          type="search"
          placeholder="Buscar productos..."
          aria-label="Buscar productos"
          autoComplete="off"
        />
      </div>

      <p className={styles.hint}>
        Escribe el nombre de un producto,
        categoría o colección.
      </p>
    </Drawer>
  )
}