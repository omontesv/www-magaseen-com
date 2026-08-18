import { useState } from 'react'

import {
  FiHeart,
  FiMenu,
  FiSearch,
  FiShoppingBag,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'

import { IconButton } from '@/components/ui'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { DesktopNavigation } from '@/features/navigation/components/DesktopNavigation'
import { MobileNavigation } from '@/features/navigation/components/MobileNavigation'
import { SearchDrawer } from '@/features/search/components/SearchDrawer'

import { BrandLogo } from '../BrandLogo'

import styles from './StoreHeader.module.css'

export function StoreHeader() {
  const [
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  ] = useState(false)

  const [
    isSearchOpen,
    setIsSearchOpen,
  ] = useState(false)

  const [
    isCartOpen,
    setIsCartOpen,
  ] = useState(false)

  return (
    <>
      <header className={styles.header}>
        <div className={styles.main}>
          <div className={styles.left}>
            <IconButton
              label="Abrir menú"
              className={styles.mobileMenuButton}
              onClick={() =>
                setIsMobileMenuOpen(true)
              }
            >
              <FiMenu size={22} />
            </IconButton>
          </div>

          <div className={styles.brand}>
            <BrandLogo />
          </div>

          <div className={styles.actions}>
            <Link
              to="/favoritos"
              className={styles.desktopAction}
            >
              <IconButton
                label="Favoritos"
              >
                <FiHeart size={19} />
              </IconButton>
            </Link>

            <IconButton
              label="Buscar"
              onClick={() =>
                setIsSearchOpen(true)
              }
            >
              <FiSearch size={20} />
            </IconButton>

            <IconButton
              label="Carrito"
              onClick={() =>
                setIsCartOpen(true)
              }
            >
              <FiShoppingBag size={20} />
            </IconButton>
          </div>
        </div>

        <DesktopNavigation />
      </header>

      <MobileNavigation
        open={isMobileMenuOpen}
        onOpenChange={setIsMobileMenuOpen}
      />

      <SearchDrawer
        open={isSearchOpen}
        onOpenChange={setIsSearchOpen}
      />

      <CartDrawer
        open={isCartOpen}
        onOpenChange={setIsCartOpen}
      />
    </>
  )
}