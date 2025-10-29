'use client'
import { useState } from 'react'

export default function OTPVerification({ onVerified }) {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [timer, setTimer] = useState(60)

  // Countdown timer
  useState(() => {
    let interval
    if (sent && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [sent, timer])

  const sendOTP = async () => {
    if (!email) {
      setMessage('Please enter your email')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/user/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) setMessage(data.error)
      else {
        setMessage('OTP sent! Check your email.')
        setSent(true)
        setTimer(60)
      }
    } catch (err) {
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
        body: JSON.stringify({ email, otp }),
      })
      const data = await res.json()
      if (!res.ok) setMessage(data.error)
      else {
        setMessage('OTP verified!')
        onVerified() // Call parent to proceed to registration
      }
    } catch (err) {
      setMessage('OTP verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center">OTP Verification</h2>
      {!sent && (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded mb-4"
          />
          <button
            onClick={sendOTP}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </button>
        </>
      )}

      {sent && (
        <>
          <p className="mb-4 text-center">OTP sent to {email}. {timer > 0 && `Resend in ${timer}s`}</p>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-2 border rounded mb-4"
          />
          <button
            onClick={verifyOTP}
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          {timer === 0 && (
            <button
              onClick={sendOTP}
              className="w-full mt-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Resend OTP
            </button>
          )}
        </>
      )}

      {message && <p className="mt-4 text-center text-sm text-gray-600">{message}</p>}
    </div>
  )
}
