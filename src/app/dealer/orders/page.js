'use client'
import { useEffect, useState } from 'react'
import styles from '../dealer.module.css'
import { api } from '../../../utils/api'

export default function DealerOrders() {
  const [orders, setOrders] = useState([])
  const [deliveryBoys, setDeliveryBoys] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, boysRes] = await Promise.all([
          api.get('/dealer/orders'),
          api.get('/dealer/delivery-boys'),
        ])
        setOrders(ordersRes.data)
        setDeliveryBoys(boysRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleAssign = async (orderId, deliveryBoyId) => {
    try {
      await api.put(`/dealer/orders/${orderId}/assign`, { deliveryBoyId })
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, delivery_boy_id: deliveryBoyId } : order
        )
      )
    } catch (err) {
      console.error(err)
    }
  }

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(`/dealer/orders/${orderId}/status`, { status })
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      )
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className={styles.ordersContainer}>
      <h1>Orders</h1>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Customer</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Date</th>
            <th>Assign Delivery Boy</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.customer_name}</td>
                <td>{order.order_type}</td>
                <td>{order.quantity}</td>
                <td>{order.order_date}</td>

                {/* Assign Delivery Boy */}
                <td>
                  <select
                    value={order.delivery_boy_id || ''}
                    onChange={(e) => handleAssign(order.id, e.target.value)}
                    className={styles.assignSelect}
                  >
                    <option value=''>-- Select --</option>
                    {deliveryBoys.map((boy) => (
                      <option key={boy.id} value={boy.id}>
                        {boy.name}
                      </option>
                    ))}
                  </select>
                </td>

                {/* Status */}
                <td>
                  <span
                    className={`${styles.statusBadge} ${
                      order.status === 'Pending'
                        ? styles.pending
                        : order.status === 'On the way'
                        ? styles.ontheway
                        : styles.delivered
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                {/* Status update */}
                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className={styles.statusDropdown}
                  >
                    <option>Pending</option>
                    <option>On the way</option>
                    <option>Delivered</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan='8' style={{ textAlign: 'center' }}>
                No orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
