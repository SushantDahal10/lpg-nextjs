export default function ManageAgents() {
  const agents = [
    { id: 1, name: 'Ramesh Thapa', region: 'Kathmandu', phone: '9801234567', status: 'Active' },
    { id: 2, name: 'Sita Lama', region: 'Pokhara', phone: '9812345678', status: 'Inactive' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Manage Agents</h2>
      <div className="bg-white shadow rounded-lg p-6">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left">Name</th>
              <th className="p-3 border text-left">Region</th>
              <th className="p-3 border text-left">Phone</th>
              <th className="p-3 border text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {agents.map(agent => (
              <tr key={agent.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{agent.name}</td>
                <td className="p-3">{agent.region}</td>
                <td className="p-3">{agent.phone}</td>
                <td className={`p-3 ${agent.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>
                  {agent.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
