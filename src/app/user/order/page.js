'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

export default function OrderWizard() {
  const searchParams = useSearchParams()
  const initialType = searchParams.get('type') === 'exchange' ? 'Exchange' : 'New'

  const [step, setStep] = useState(0)
  const [type, setType] = useState(initialType)
  const [company, setCompany] = useState('Koshi')
  const [quantity, setQuantity] = useState(1)
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [savedAddresses, setSavedAddresses] = useState(['Kathmandu, Nepal', 'Lalitpur, Nepal'])

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3))
  const handleBack = () => setStep(prev => Math.max(prev - 1, 0))

  const handlePlaceOrder = async () => {
    if (!type || !company || quantity <= 0 || !phone || !address) {
      setError('Please fill all fields correctly')
      return
    }
    setLoading(true)
    setError('')
    try {
      // call backend API
      // await api.placeOrder({ type, company, quantity, phone, address })
      setSuccess(`Your ${type} order for ${quantity} ${company} cylinder(s) has been placed!`)
    } catch (err) {
      setError(err.message || 'Order failed')
    } finally {
      setLoading(false)
    }
  }

  const fetchCurrentAddress = async (lat, lng) => {
    try {
      // Using OpenStreetMap Nominatim API for reverse geocoding
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      )
      const data = await res.json()
      return data.display_name || `Lat: ${lat}, Lon: ${lng}`
    } catch {
      return `Lat: ${lat}, Lon: ${lng}`
    }
  }

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude, longitude } = pos.coords
        const readableAddress = await fetchCurrentAddress(latitude, longitude)
        setAddress(readableAddress)
      },
      () => alert('Location not found')
    )
  }

  const stepContent = [
    // Step 0: Order Type
    <div key="step-type" className="flex flex-col gap-4">
      <label className="text-gray-700 font-semibold">Order Type</label>
      <div className="flex gap-4">
        {['New', 'Exchange'].map(opt => (
          <button
            key={opt}
            onClick={() => setType(opt)}
            className={`flex-1 py-3 rounded-xl font-semibold border transition ${
              type === opt
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {opt} Cylinder
          </button>
        ))}
      </div>
    </div>,

    // Step 1: Company & Quantity
    <div key="step-company" className="flex flex-col gap-4">
      <label className="text-gray-700 font-semibold">Company</label>
      <div className="flex gap-4 flex-wrap">
        {['Koshi', 'Subida', 'Rijalco'].map(comp => (
          <button
            key={comp}
            onClick={() => setCompany(comp)}
            className={`flex-1 py-3 rounded-xl font-semibold border transition ${
              company === comp
                ? 'bg-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {comp}
          </button>
        ))}
      </div>

      <label className="text-gray-700 font-semibold">Quantity</label>
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={e => setQuantity(Number(e.target.value))}
        className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      />
    </div>,

    // Step 2: Phone & Address
    <div key="step-address" className="flex flex-col gap-4">
      <label className="text-gray-700 font-semibold">Phone Number</label>
      <input
        type="tel"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      />

      <label className="text-gray-700 font-semibold">Delivery Address</label>
      <input
        type="text"
        value={address}
        onChange={e => setAddress(e.target.value)}
        placeholder="Enter delivery address or select below"
        className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      />

      <div className="flex flex-col gap-2 mt-2">
        <span className="font-semibold text-gray-600">Select Saved Address</span>
        <div className="flex gap-2 flex-wrap">
          {savedAddresses.map((addr, i) => (
            <button
              key={i}
              onClick={() => setAddress(addr)}
              className="bg-gray-200 px-3 py-2 rounded-xl hover:bg-gray-300"
            >
              {addr}
            </button>
          ))}
        </div>

        <span className="font-semibold text-gray-600 mt-2">Or Use Current Location</span>
        <button
          onClick={handleUseCurrentLocation}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          Use Current Location
        </button>
      </div>
    </div>,

    // Step 3: Review & Place
    <div key="step-review" className="flex flex-col gap-4">
      <h3 className="font-semibold text-lg">Review Your Order</h3>
      <p>
        <strong>Type:</strong> {type}
      </p>
      <p>
        <strong>Company:</strong> {company}
      </p>
      <p>
        <strong>Quantity:</strong> {quantity}
      </p>
      <p>
        <strong>Phone:</strong> {phone}
      </p>
      <p>
        <strong>Address:</strong> {address}
      </p>
      <button
        onClick={handlePlaceOrder}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-semibold shadow-lg transition disabled:opacity-50 mt-4"
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </div>,
  ]

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Place Cylinder Order</h1>

      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8">
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center">{error}</p>}
        {success && <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-center">{success}</p>}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {stepContent[step]}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="px-6 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 disabled:opacity-50"
          >
            Back
          </button>
          {step < stepContent.length - 1 && (
            <button className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700" onClick={handleNext}>
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
