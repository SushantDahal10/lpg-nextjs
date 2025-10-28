export default function AdminDashboard() {
  const stats = [
    { label: 'Total Agents', value: 24 },
    { label: 'Total Dealers', value: 58 },
    { label: 'Total Orders', value: 423 },
    { label: 'Total Users', value: 510 },
  ]

  const recentOrders = [
    { id: 1, customer: 'John Doe', dealer: 'LPG Express', amount: '₹1,250', status: 'Delivered' },
    { id: 2, customer: 'Jane Smith', dealer: 'QuickGas', amount: '₹900', status: 'Pending' },
    { id: 3, customer: 'Amit Kumar', dealer: 'FuelFast', amount: '₹1,100', status: 'Cancelled' },
  ]

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="p-5 bg-white shadow rounded-xl text-center hover:shadow-lg transition"
          >
            <h3 className="text-gray-600 text-sm">{label}</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white shadow rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Recent Orders</h3>
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3 border">Customer</th>
              <th className="text-left p-3 border">Dealer</th>
              <th className="text-left p-3 border">Amount</th>
              <th className="text-left p-3 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.dealer}</td>
                <td className="p-3">{order.amount}</td>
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
