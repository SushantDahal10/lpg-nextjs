export default function ManageUsers() {
  const users = [
    { id: 1, name: 'Amit Kumar', email: 'amit@example.com', phone: '9812345678', status: 'Active' },
    { id: 2, name: 'Rita Sharma', email: 'rita@example.com', phone: '9808765432', status: 'Blocked' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Manage Users</h2>
      <div className="bg-white shadow rounded-lg p-6">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left">Name</th>
              <th className="p-3 border text-left">Email</th>
              <th className="p-3 border text-left">Phone</th>
              <th className="p-3 border text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.phone}</td>
                <td className={`p-3 ${user.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>
                  {user.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
