'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { api } from '../../../../utils/api'

const statusOrder = ['Pending', 'Dispatched', 'Delivered']

const statusColors = {
  Pending: 'bg-yellow-500',
  Dispatched: 'bg-blue-500',
  Delivered: 'bg-green-500'
}

export default function TrackOrder() {
  const params = useParams()
  const router = useRouter()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editingAddress, setEditingAddress] = useState(false)
  const [address, setAddress] = useState('')

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true)
        const data = await api.getOrderById(params.id)
        setOrder(data)
        setAddress(data?.address || '')
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [params.id])

  if (loading) return <p className="text-center mt-10">Loading order details...</p>
  if (!order) return <p className="text-center mt-10">Order not found!</p>

  const completedIndex = statusOrder.indexOf(order.status)

  const handleSaveAddress = () => {
    // Here you would call API to save the updated address
    setOrder({ ...order, address })
    setEditingAddress(false)
    alert('Address updated successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Track Order #{order.id}</h1>

      {/* Dealer & Company Info */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <p className="text-gray-600"><span className="font-semibold">Company:</span> {order.company}</p>
        <p className="text-gray-600"><span className="font-semibold">Dealer:</span> {order.dealer || 'Assigned soon'}</p>
        <p className="text-gray-600"><span className="font-semibold">Delivery Agent:</span> {order.agent || 'Not assigned yet'}</p>

        {/* Editable Address */}
        <div className="mt-2">
          <span className="font-semibold text-gray-700">Address:</span>
          {order.status === 'Pending' ? (
            editingAddress ? (
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                <button
                  onClick={handleSaveAddress}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Save
                </button>
                <button
                  onClick={() => { setEditingAddress(false); setAddress(order.address) }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="mt-1 flex gap-2 items-center">
                <span className="text-gray-700">{order.address}</span>
                <button
                  onClick={() => setEditingAddress(true)}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Edit
                </button>
              </div>
            )
          ) : (
            <p className="mt-1 text-gray-700">{order.address}</p>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl shadow p-6 flex justify-between mb-6">
        {statusOrder.map((s, idx) => {
          const completed = idx <= completedIndex
          return (
            <div key={s} className="flex-1 flex flex-col items-center relative">
              <div
                className={`w-5 h-5 rounded-full mb-2 ${completed ? statusColors[s] : 'bg-gray-300'}`}
              ></div>
              <span className="text-sm text-gray-600">{s}</span>
              {idx < statusOrder.length - 1 && (
                <div className="absolute top-2 left-1/2 w-full h-1 -z-10 transform -translate-x-1/2">
                  <div
                    className={`h-1 w-full rounded-full ${idx < completedIndex ? statusColors[statusOrder[idx]] : 'bg-gray-300'}`}
                  ></div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mt-2 px-6 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg text-gray-800 font-semibold transition"
      >
        Back to Orders
      </button>
    </div>
  )
}
