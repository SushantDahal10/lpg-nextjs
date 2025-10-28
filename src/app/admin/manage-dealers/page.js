export default function ManageDealers() {
  const dealers = [
    { id: 1, name: 'LPG Express', city: 'Kathmandu', phone: '9804567890' },
    { id: 2, name: 'QuickGas', city: 'Pokhara', phone: '9819876543' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Manage Dealers</h2>
      <div className="bg-white shadow rounded-lg p-6">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left">Dealer Name</th>
              <th className="p-3 border text-left">City</th>
              <th className="p-3 border text-left">Phone</th>
            </tr>
          </thead>
          <tbody>
            {dealers.map(dealer => (
              <tr key={dealer.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{dealer.name}</td>
                <td className="p-3">{dealer.city}</td>
                <td className="p-3">{dealer.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
