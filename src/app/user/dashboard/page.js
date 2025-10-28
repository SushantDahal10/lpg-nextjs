'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '../../../utils/api'

const cylinderIcons = {
  New: '/assets/icons/new-cylinder.png',
  Exchange: '/assets/icons/exchange-cylinder.png'
}

export default function UserDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true)
      try {
        const data = await api.getUserOrders()
        setOrders(data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const statusColors = {
    Pending: 'bg-yellow-500',
    Dispatched: 'bg-blue-500',
    Delivered: 'bg-green-500',
    Canceled: 'bg-red-500'
  }

  const statusOrder = ['Pending', 'Dispatched', 'Delivered']

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          Welcome Back!
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">
          Order cylinders or track your previous orders easily.
        </p>
      </div>

      {/* Order Options */}
      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6 mb-12">
        {['New', 'Exchange'].map((type) => (
          <div
            key={type}
            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl cursor-pointer p-8 flex flex-col items-center justify-center transition transform hover:-translate-y-1 hover:scale-[1.03]"
            onClick={() => router.push(`/user/order?type=${type.toLowerCase()}`)}
          >
            <h2 className={`text-xl font-semibold mb-2 ${type === 'New' ? 'text-green-600' : 'text-yellow-500'}`}>
              {type} Cylinder
            </h2>
            <p className="text-gray-600 mb-4 text-center">
              {type === 'New'
                ? 'Order a brand new cylinder.'
                : 'Exchange your old cylinder.'}
            </p>
            <button className={`px-6 py-2 rounded-xl shadow-md text-white font-semibold transition 
              ${type === 'New' ? 'bg-green-600 hover:bg-green-700' : 'bg-yellow-500 hover:bg-yellow-600'}`}>
              {type} Now
            </button>
          </div>
        ))}
      </div>

      {/* Orders Section */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Orders</h2>

        {loading ? (
          <p className="text-center text-gray-600">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-600">You have no orders yet.</p>
        ) : (
          <div className="flex overflow-x-auto gap-4 pb-4">
            {orders.map((order, i) => {
              const completedIndex = statusOrder.indexOf(order.status)
              return (
                <div
                  key={i}
                  className="min-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col gap-2 flex-shrink-0 hover:scale-[1.02]"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <img
                      src={cylinderIcons[order.type] || '/assets/icons/new-cylinder.png'}
                      alt="cylinder"
                      className="w-12 h-12"
                    />
                    <div className="flex-1">
                      <h3 className="text-md font-semibold text-gray-800">{order.type} Cylinder</h3>
                      <p className="text-gray-500 text-sm">{order.company || 'N/A'}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${statusColors[order.status] || 'bg-gray-400'}`}>
                      {order.status || 'Pending'}
                    </span>
                  </div>

                  {/* Animated Timeline with connecting line */}
                  <div className="relative flex items-center justify-between mt-4 px-2">
                    {statusOrder.map((s, idx) => {
                      const completed = idx <= completedIndex
                      return (
                        <div key={s} className="relative flex-1 flex flex-col items-center">
                          {/* Dot */}
                          <div
                            className={`w-4 h-4 rounded-full mb-1 transition-all duration-500 cursor-pointer ${
                              completed ? statusColors[s] : 'bg-gray-300'
                            }`}
                            title={s}
                          ></div>
                          {/* Label */}
                          <span className="text-xs text-gray-600">{s}</span>

                          {/* Connecting Line */}
                          {idx < statusOrder.length - 1 && (
                            <div className="absolute top-1.5 left-1/2 w-full h-1 -z-10 transform -translate-x-1/2">
                              <div
                                className={`h-1 w-full rounded-full transition-all duration-500 ${
                                  idx < completedIndex ? statusColors[statusOrder[idx]] : 'bg-gray-300'
                                }`}
                              ></div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Footer: Dealer & Date */}
                  <div className="flex justify-between text-sm text-gray-600 mt-3">
                    <p>Dealer: {order.dealer || 'Assigned soon'}</p>
                    <p>{order.date || 'N/A'}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {order.status !== 'Delivered' && (
                   <button
  onClick={() => router.push(`/user/track/${order.id}`)}
  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-1 rounded-lg text-sm font-semibold transition"
>
  Track
</button>

                    )}
                    {order.status === 'Delivered' && (
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1 rounded-lg text-sm font-semibold transition">
                        Repeat
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
