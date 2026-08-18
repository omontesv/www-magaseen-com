import { NavLink } from 'react-router-dom'

import { STORE_NAVIGATION } from '@/constants/navigation.constants'

import styles from './DesktopNavigation.module.css'

export function DesktopNavigation() {
  return (
    <nav
      className={styles.navigation}
      aria-label="Navegación principal"
    >
      <ul className={styles.list}>
        {STORE_NAVIGATION.map((item) => (
          <li key={item.href}>
            <NavLink
              to={item.href}
              className={({ isActive }) =>
                [
                  styles.link,
                  isActive
                    ? styles.active
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}