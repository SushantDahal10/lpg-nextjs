'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Register() {
  const router = useRouter()
  const [form, setForm] = useState({ full_name: '', email: '', password: '', phone: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // OTP states
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otp, setOtp] = useState('')
  const [timer, setTimer] = useState(0)

  // Timer countdown
  useEffect(() => {
    let interval
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [otpSent, timer])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const sendOTP = async () => {
    if (!form.email) {
      setMessage('Please enter your email')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/user/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email }),
      })
      const data = await res.json()
      if (!res.ok) setMessage(data.error)
      else {
        setMessage('OTP sent! Check your email.')
        setOtpSent(true)
        setTimer(60) // start 60s timer
      }
    } catch {
      setMessage('Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const verifyOTP = async () => {
    if (!otp) {
      setMessage('Please enter OTP')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/user/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, otp }),
      })
      const data = await res.json()
      if (!res.ok) setMessage(data.error)
      else {
        setMessage('OTP verified! You can now complete registration.')
        setOtpVerified(true)
      }
    } catch {
      setMessage('OTP verification failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!otpVerified) {
      setMessage('Please verify your email first')
      return
    }

    if (!form.full_name || !form.password || !form.phone) {
      setMessage('Please fill all fields')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) setMessage(data.error)
      else {
        setMessage(data.message)
        router.push('/auth/login')
      }
    } catch {
      setMessage('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center">Create Account</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Email + OTP button */}
        <div className="flex gap-2">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="flex-1 p-2 border rounded"
            required
            disabled={otpVerified} // lock email after verification
          />
          <button
            type="button"
            onClick={sendOTP}
            disabled={loading || (otpSent && timer > 0)}
            className="px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {otpSent ? (timer > 0 ? `Resend (${timer}s)` : 'Resend OTP') : 'Send OTP'}
          </button>
        </div>

        {/* OTP input + verify button */}
        {otpSent && !otpVerified && (
          <div className="flex gap-2">
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="flex-1 p-2 border rounded"
            />
            <button
              type="button"
              onClick={verifyOTP}
              disabled={loading}
              className="px-4 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              Verify
            </button>
          </div>
        )}

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          disabled={loading || !otpVerified}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      {message && <p className="mt-4 text-center text-sm text-gray-600">{message}</p>}
    </div>
  )
}
