'use client'

export default function PickupsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Pickup Requests</h1>
      <div className="bg-white shadow rounded-lg p-5">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Order ID</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Customer</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Address</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className="px-4 py-2">#1025</td>
              <td className="px-4 py-2">Alice Brown</td>
              <td className="px-4 py-2">123 Main St</td>
              <td className="px-4 py-2 text-red-500 font-semibold">Pending</td>
              <td className="px-4 py-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-500">
                  Mark Complete
                </button>
              </td>
            </tr>
            {/* More rows */}
          </tbody>
        </table>
      </div>
    </div>
  )
}
