import { Outlet } from 'react-router-dom'

import { AnnouncementBar } from '@/components/common/AnnouncementBar'
import { StoreFooter } from '@/components/common/StoreFooter'
import { StoreHeader } from '@/components/common/StoreHeader'

import styles from './StoreLayout.module.css'

export function StoreLayout() {
  return (
    <div className={styles.layout}>
      <AnnouncementBar />

      <StoreHeader />

      <main className={styles.main}>
        <Outlet />
      </main>

      <StoreFooter />
    </div>
  )
}