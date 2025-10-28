export default function ManageOrders() {
  const orders = [
    { id: 'ORD001', customer: 'John Doe', dealer: 'QuickGas', date: '2025-10-28', status: 'Delivered' },
    { id: 'ORD002', customer: 'Sita Lama', dealer: 'LPG Express', date: '2025-10-27', status: 'Pending' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Manage Orders</h2>
      <div className="bg-white shadow rounded-lg p-6">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left">Order ID</th>
              <th className="p-3 border text-left">Customer</th>
              <th className="p-3 border text-left">Dealer</th>
              <th className="p-3 border text-left">Date</th>
              <th className="p-3 border text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.dealer}</td>
                <td className="p-3">{order.date}</td>
                <td
                  className={`p-3 font-medium ${
                    order.status === 'Delivered'
                      ? 'text-green-600'
                      : order.status === 'Pending'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {order.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
