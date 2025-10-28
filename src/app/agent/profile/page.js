'use client'

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-3xl font-bold text-gray-800">Your Profile</h1>
      <form className="bg-white shadow rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-gray-700">Name</label>
          <input type="text" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-gray-700">Email</label>
          <input type="email" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-gray-700">Phone</label>
          <input type="tel" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" placeholder="+1234567890" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500">
          Update Profile
        </button>
      </form>
    </div>
  )
}
