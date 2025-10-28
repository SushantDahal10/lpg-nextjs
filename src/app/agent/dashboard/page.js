'use client'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Welcome, Agent!</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-gray-500 text-sm">Total Pickups</h2>
          <p className="text-2xl font-bold text-gray-800 mt-2">128</p>
        </div>
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-gray-500 text-sm">Completed</h2>
          <p className="text-2xl font-bold text-green-500 mt-2">102</p>
        </div>
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-gray-500 text-sm">Pending</h2>
          <p className="text-2xl font-bold text-red-500 mt-2">26</p>
        </div>
      </div>

      {/* Recent Pickups Table */}
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-gray-800 font-semibold mb-4">Recent Pickups</h2>
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Order ID</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Customer</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className="px-4 py-2">#1023</td>
              <td className="px-4 py-2">John Doe</td>
              <td className="px-4 py-2 text-green-500 font-semibold">Completed</td>
              <td className="px-4 py-2">28 Oct 2025</td>
            </tr>
            <tr>
              <td className="px-4 py-2">#1024</td>
              <td className="px-4 py-2">Jane Smith</td>
              <td className="px-4 py-2 text-red-500 font-semibold">Pending</td>
              <td className="px-4 py-2">28 Oct 2025</td>
            </tr>
            {/* Add more rows dynamically */}
          </tbody>
        </table>
      </div>
    </div>
  )
}
