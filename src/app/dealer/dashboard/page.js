'use client'
import styles from '../dealer.module.css'
import { useEffect, useState } from 'react'
import { api } from '../../../utils/api'

export default function DealerDashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pending: 0,
    delivered: 0,
    earnings: 0,
  })

  useEffect(() => {
    // Example API call (replace with your actual endpoint)
    const fetchStats = async () => {
      try {
        const res = await api.get('/dealer/stats')
        setStats(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchStats()
  }, [])

  return (
    <div className={styles.dashboardContainer}>
      <h1 className={styles.pageTitle}>Dashboard Overview</h1>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h2>Total Orders</h2>
          <p>{stats.totalOrders}</p>
        </div>

        <div className={styles.statCard}>
          <h2>Pending Deliveries</h2>
          <p>{stats.pending}</p>
        </div>

        <div className={styles.statCard}>
          <h2>Delivered Orders</h2>
          <p>{stats.delivered}</p>
        </div>

        <div className={styles.statCard}>
          <h2>Total Earnings</h2>
          <p>₹{stats.earnings}</p>
        </div>
      </div>

      <div className={styles.recentSection}>
        <h2>Recent Orders</h2>
        <p>Coming soon: table showing the 5 most recent orders...</p>
      </div>
    </div>
  )
}
