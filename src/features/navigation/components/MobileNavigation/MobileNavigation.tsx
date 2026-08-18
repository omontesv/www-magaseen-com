import { NavLink } from 'react-router-dom'

import { Drawer } from '@/components/ui'
import { STORE_NAVIGATION } from '@/constants/navigation.constants'

import styles from './MobileNavigation.module.css'

interface MobileNavigationProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNavigation({
  open,
  onOpenChange,
}: MobileNavigationProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="MAGASEEN"
      description="Explora nuestra tienda"
      side="left"
      size="md"
    >
      <nav aria-label="Navegación móvil">
        <ul className={styles.list}>
          <li>
            <NavLink
              to="/tienda"
              className={styles.link}
              onClick={() =>
                onOpenChange(false)
              }
            >
              Tienda
            </NavLink>
          </li>

          {STORE_NAVIGATION.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                className={styles.link}
                onClick={() =>
                  onOpenChange(false)
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}

          <li className={styles.secondary}>
            <NavLink
              to="/servicios"
              className={styles.link}
              onClick={() =>
                onOpenChange(false)
              }
            >
              Servicios
            </NavLink>
          </li>
        </ul>
      </nav>
    </Drawer>
  )
}