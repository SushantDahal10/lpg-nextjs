'use client'

import { useEffect, useState } from 'react'
import { api } from '../../../utils/api'

export default function UserProfile() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      try {
        const data = await api.getUserProfile()
        setUser(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await api.updateUserProfile(user)
      setSuccess('Profile updated successfully!')
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
      setTimeout(() => setSuccess(''), 3000)
    }
  }

  if (loading) return <p className="text-center mt-10">Loading profile...</p>

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          disabled
          className="p-3 border rounded-lg bg-gray-100"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={user.phone}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />
        <textarea
          name="address"
          placeholder="Address"
          value={user.address}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />
        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={user.password}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
      >
        {saving ? 'Saving...' : 'Save Changes'}
      </button>

      {success && <p className="mt-4 text-green-600">{success}</p>}
    </div>
  )
}
