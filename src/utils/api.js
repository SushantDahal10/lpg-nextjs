// src/utils/api.js
export const api = {
  // Fetch all user orders
  getUserOrders: async () => {
    return [
      {
        id: '123',
        type: 'New',
        company: 'Koshi',
        dealer: 'Biratnagar Dealer',
        status: 'Pending',
        date: '2025-10-27',
        agent: null,
        address: '123 Main Street, Biratnagar'
      },
      {
        id: '124',
        type: 'Exchange',
        company: 'Rijalco',
        dealer: 'Biratnagar Dealer',
        status: 'Dispatched',
        date: '2025-10-26',
        agent: 'Ram Kumar',
        address: '456 Secondary Road, Biratnagar'
      }
    ]
  },

  // Fetch a single order by ID
  getOrderById: async (id) => {
    const orders = await api.getUserOrders()
    return orders.find((o) => o.id === id) || null
  }
}
