'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import styles from './dealer.module.css'

export default function DealerLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('dealerToken')
    router.push('/')
  }

  return (
    <div className={styles.dealerContainer}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>GasDealer</h2>
        <nav className={styles.navMenu}>
          <Link href="/dealer/dashboard" className={pathname === '/dealer/dashboard' ? styles.active : ''}>
            Dashboard
          </Link>
          <Link href="/dealer/delivery-boys" className={pathname === '/dealer/delivery-boys' ? styles.active : ''}>
            Delivery Boys
          </Link>
          <Link href="/dealer/orders" className={pathname === '/dealer/orders' ? styles.active : ''}>
            Orders
          </Link>
          <Link href="/dealer/profile" className={pathname === '/dealer/profile' ? styles.active : ''}>
            Profile
          </Link>
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
      </aside>

      {/* Main Section */}
      <div className={styles.mainContent}>
        <header className={styles.header}>
          <h1 className={styles.headerTitle}>Dealer Portal</h1>
        </header>
        <main className={styles.pageContent}>
          {children}
        </main>
      </div>
    </div>
  )
}
